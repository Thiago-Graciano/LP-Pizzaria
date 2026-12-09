"""
Recorta cada ingrediente da foto de ingredientes (fundo preto) e salva um WebP com fundo transparente.

Uso (na raiz do projeto):  python3 tools/recortar_ingredientes.py
Precisa de: pip install pillow numpy scipy

Como funciona:
- Peças sólidas (tomate, muçarela, manjericão): a máscara é o maior pedaço com a cor da peça
  (vermelho, branco, verde...), os buracos são preenchidos e a borda é suavizada.
- Farinha: o próprio brilho vira transparência, então cada grãozinho de pó continua solto no ar.
- Em ambos, a cor da borda é "des-misturada" do preto (cor / alfa), para não sobrar contorno escuro.

Para trocar a foto, ajuste as caixas em PECAS (x0, y0, x1, y1 em pixels da foto original).
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / 'src/assets/images/ingredientes.webp'
DESTINO = RAIZ / 'src/assets/images/ingredientes'

# nome do arquivo: (caixa na foto, tipo). O tipo diz que cor pertence à peça, para não
# levar junto um pedaço do vizinho (ex.: a muçarela encostada no tomate).
PECAS = {
    'farinha': ((940, 662, 1280, 880), 'po'),
    'tomate': ((350, 598, 578, 918), 'vermelho'),
    'tomate-2': ((40, 0, 368, 314), 'vermelho'),
    'tomate-3': ((782, 275, 1095, 566), 'vermelho'),
    'mucarela': ((708, 0, 1012, 310), 'branco'),
    'mucarela-2': ((198, 265, 556, 592), 'branco'),
    'mucarela-3': ((616, 622, 778, 822), 'branco'),
    'manjericao': ((556, 188, 706, 420), 'verde'),
    'manjericao-2': ((766, 645, 988, 892), 'verde'),
    'manjericao-3': ((1110, 334, 1236, 438), 'verde'),
}

# Que pixel pode ser semente da peça, por tipo (rgb de 0 a 1).
COR = {
    'vermelho': lambda r, g, b: r > g * 1.35,
    'verde': lambda r, g, b: (g > r * 1.05) & (g > b * 1.1),
    # Branco/creme: claro e sem puxar para vermelho nem verde (as sombras da muçarela são amareladas).
    'branco': lambda r, g, b: (np.maximum(r, g) > 0.3) & (r < g * 1.25) & (g < r * 1.08),
}


def alfa_solido(rgb: np.ndarray, tipo: str) -> np.ndarray:
    """Máscara do maior pedaço com a cor do tipo, com buracos preenchidos e borda suave."""
    v = rgb.max(axis=2)
    semente = COR[tipo](*rgb.transpose(2, 0, 1)) & (v > 0.09)
    # A abertura solta os grãos de farinha grudados na borda antes de escolher o maior pedaço.
    semente = ndimage.binary_opening(semente, iterations=2)
    rotulos, n = ndimage.label(semente)
    if n == 0:
        raise ValueError('nenhum objeto encontrado na caixa')
    tamanhos = ndimage.sum(semente, rotulos, range(1, n + 1))
    maior = rotulos == (np.argmax(tamanhos) + 1)
    cheio = ndimage.binary_fill_holes(ndimage.binary_closing(maior, iterations=6))
    # Miolo opaco + 2 px de borda que acompanham o brilho (sombras finas e cabinhos).
    miolo = ndimage.binary_erosion(cheio, iterations=1).astype(float)
    borda = np.clip((v - 0.05) / 0.14, 0, 1) * ndimage.binary_dilation(cheio, iterations=2)
    return ndimage.gaussian_filter(np.maximum(miolo, borda), 0.6)


def alfa_po(rgb: np.ndarray) -> np.ndarray:
    """O brilho vira alfa; as bordas da caixa somem em degradê para o pó não terminar reto."""
    v = rgb.max(axis=2)
    saturacao = (v - rgb.min(axis=2)) / np.maximum(v, 1e-3)
    # Farinha é neutra: o que tem cor (folha, tomate) fica de fora.
    alfa = np.clip((v - 0.1) / 0.5, 0, 1) * np.clip(1 - (saturacao - 0.25) * 4, 0, 1)
    h, w = v.shape
    yy, xx = np.mgrid[0:h, 0:w]
    dist = np.sqrt(((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2)
    return alfa * np.clip((1.05 - dist) / 0.35, 0, 1)


def recortar(foto: np.ndarray, caixa, tipo: str) -> Image.Image:
    x0, y0, x1, y1 = caixa
    rgb = foto[y0:y1, x0:x1]
    alfa = alfa_po(rgb) if tipo == 'po' else alfa_solido(rgb, tipo)
    # Des-mistura do fundo preto: a foto mostra cor*alfa, então a cor real é foto/alfa.
    cor = np.clip(rgb / np.maximum(alfa, 1e-3)[..., None], 0, 1)
    rgba = np.dstack([cor, alfa])
    img = Image.fromarray((rgba * 255).round().astype(np.uint8), 'RGBA')
    return img.crop(img.getbbox())


def main():
    foto = np.asarray(Image.open(ORIGEM).convert('RGB'), dtype=float) / 255
    DESTINO.mkdir(exist_ok=True)
    for nome, (caixa, tipo) in PECAS.items():
        img = recortar(foto, caixa, tipo)
        img.save(DESTINO / f'{nome}.webp', quality=88, method=6)
        # Autoverificação: um recorte sólido precisa ter miolo opaco e cantos transparentes.
        a = np.asarray(img)[..., 3]
        assert a.max() == 255 and a[0, 0] < 40, f'{nome}: recorte suspeito'
        print(f'{nome}: {img.size[0]}x{img.size[1]}')


if __name__ == '__main__':
    main()
