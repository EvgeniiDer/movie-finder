// src/data/movies.ts
export interface Movie {
  id: number;
  title: string;
  year: number;
  posterUrl: string;
}


export const moviesData: Movie[] = [
  { id: 1, title: 'Побег из Шоушенка', year: 1994, posterUrl: 'https://placehold.co/200x300?text=Movie+1' },
  { id: 2, title: 'Крёстный отец', year: 1972, posterUrl: 'https://placehold.co/200x300?text=Movie+2' },
  { id: 3, title: 'Тёмный рыцарь', year: 2008, posterUrl: 'https://placehold.co/200x300?text=Movie+3' },
  { id: 4, title: '12 разгневанных мужчин', year: 1957, posterUrl: 'https://placehold.co/200x300?text=Movie+4' },
  { id: 5, title: 'Список Шиндлера', year: 1993, posterUrl: 'https://placehold.co/200x300?text=Movie+5' },
  { id: 6, title: 'Властелин колец: Возвращение короля', year: 2003, posterUrl: 'https://placehold.co/200x300?text=Movie+6' },
  { id: 7, title: 'Криминальное чтиво', year: 1994, posterUrl: 'https://placehold.co/200x300?text=Movie+7' },
  { id: 8, title: 'Форрест Гамп', year: 1994, posterUrl: 'https://placehold.co/200x300?text=Movie+8' },
  { id: 9, title: 'Начало', year: 2010, posterUrl: 'https://placehold.co/200x300?text=Movie+9' },
  { id: 10, title: 'Бойцовский клуб', year: 1999, posterUrl: 'https://placehold.co/200x300?text=Movie+10' },
  { id: 11, title: 'Матрица', year: 1999, posterUrl: 'https://placehold.co/200x300?text=Movie+11' },
  { id: 12, title: 'Хороший, плохой, злой', year: 1966, posterUrl: 'https://placehold.co/200x300?text=Movie+12' },
  { id: 13, title: 'Пролетая над гнездом кукушки', year: 1975, posterUrl: 'https://placehold.co/200x300?text=Movie+13' },
  { id: 14, title: 'Семь', year: 1995, posterUrl: 'https://placehold.co/200x300?text=Movie+14' },
  { id: 15, title: 'Молчание ягнят', year: 1991, posterUrl: 'https://placehold.co/200x300?text=Movie+15' },
];