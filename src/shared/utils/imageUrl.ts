/*
  Las capturas de resume.json y services.json viven en dos sitios:
  - Cloudinary: se piden ya reducidas y en el formato que acepte el navegador.
  - public/: rutas que empiezan por «/»; solo hay que respetar el base path.
    Si el nombre termina en -800 o -1600, existen ambos anchos.
*/
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/.+?\/upload\/)(.*?)((?:v\d+\/)?[^/]+)$/;
const LOCAL_SIZED = /-(?:800|1600)(\.\w+)$/;

export function imageUrl(src: string, width: 800 | 1600 = 800): string {
  const cloudinary = src.match(CLOUDINARY);
  if (cloudinary) {
    const [, base, transforms, file] = cloudinary;
    return `${base}${transforms}c_limit,f_auto,q_auto,w_${width}/${file}`;
  }
  if (src.startsWith('/')) {
    const sized = src.replace(LOCAL_SIZED, `-${width}$1`);
    return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${sized}`;
  }
  return src;
}

/** Para <img srcset>: el navegador elige según el ancho pintado y la densidad. */
export function imageSrcset(src: string): string {
  return `${imageUrl(src, 800)} 800w, ${imageUrl(src, 1600)} 1600w`;
}
