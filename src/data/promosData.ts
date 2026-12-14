
export interface PromoDay {
  id: string;
  orden: number;
  dayName: string;
  shortDay: string;
  title: string;
  description: string;
  badge: string;
  highlights: string[];
}

export const PROMOS_DATA: PromoDay[] = [
  {
    id: 'lunes',
    orden: 0,
    dayName: 'Lunes',
    shortDay: 'LUN',
    title: 'Lunes de Aseos',
    description: 'Ofertas especiales en productos de aseo y limpieza para el cuidado de tu hogar.',
    badge: 'Descuentos Especiales',
    highlights: ['Detergentes y blanqueadores', 'Suavizantes y desinfectantes', 'Artículos de limpieza para el hogar']
  },
  {
    id: 'martes',
    orden: 1,
    dayName: 'Martes',
    shortDay: 'MAR',
    title: 'Martes de Pollo',
    description: 'Promociones especiales en pollo fresco y cortes seleccionados.',
    badge: 'Precio Especial',
    highlights: ['Pollo fresco seleccionado', 'Cortes de pollo para tus comidas', 'Calidad y frescura garantizada']
  },
  {
    id: 'miercoles',
    orden: 2,
    dayName: 'Miércoles',
    shortDay: 'MIÉ',
    title: 'Miércoles de Fruver',
    description: 'Frutas, verduras y hortalizas frescas seleccionadas para tu mesa.',
    badge: 'Cosecha Fresca',
    highlights: ['Frutas frescas de temporada', 'Verduras y hortalizas seleccionadas', 'Calidad del campo a tu mesa']
  },
  {
    id: 'jueves',
    orden: 3,
    dayName: 'Jueves',
    shortDay: 'JUE',
    title: 'Jueves de Carnes Rojas',
    description: 'Cortes seleccionados de carnes rojas con la higiene y frescura de nuestra carnicería.',
    badge: 'Carnicería Selecta',
    highlights: ['Cortes especiales de res', 'Carne fresca para asar y sudar', 'Calidad y frescura en carnicería']
  },
  {
    id: 'viernes',
    orden: 4,
    dayName: 'Viernes',
    shortDay: 'VIE',
    title: 'Viernes de Cerdo & Pescado',
    description: 'Promociones especiales en cortes de cerdo y pescados seleccionados.',
    badge: 'Fin de Semana Betel',
    highlights: ['Cortes frescos de cerdo', 'Pescados y mariscos seleccionados', 'Frescura garantizada']
  }
];
