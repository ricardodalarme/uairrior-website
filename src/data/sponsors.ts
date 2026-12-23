import type { ImageMetadata } from 'astro';
import lab from '../assets/images/sponsors/3d-lab.webp';
import boxer from '../assets/images/sponsors/boxer.webp';
import circuibras from '../assets/images/sponsors/circuibras.webp';
import lna from '../assets/images/sponsors/lna.webp';
import lojaEletrica from '../assets/images/sponsors/loja-eletrica.webp';
import mahle from '../assets/images/sponsors/mahle.webp';
import mouser from '../assets/images/sponsors/mouser.webp';
import tekbond from '../assets/images/sponsors/tekbond.webp';
import usintek from '../assets/images/sponsors/usintek.webp';

export const sponsors: { name: string; logo: ImageMetadata }[] = [
  { name: 'MAHLE', logo: mahle },
  { name: 'Mouser Electronics', logo: mouser },
  { name: 'LNA - Laboratório Nacional de Astrofísica', logo: lna },
  { name: 'Tekbond', logo: tekbond },
  { name: 'Circuibras', logo: circuibras },
  { name: 'Usintek', logo: usintek },
  { name: '3D Lab', logo: lab },
  { name: 'Boxer', logo: boxer },
  { name: 'Loja Elétrica', logo: lojaEletrica },
];
