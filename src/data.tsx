import {
  IconBell,
  IconBriefcase,
  IconChartBar,
  IconFileText,
  IconHome,
  IconMessage,
  IconSettings,
  IconUser,
} from '@tabler/icons-react';
import type { ReactNode } from 'react';

export type NavItem = {
  label: string;
  to: string;
  icon: ReactNode;
};

export type VacancyStatus = 'available' | 'sent' | 'review' | 'interview';

export type Vacancy = {
  id: number;
  title: string;
  company: string;
  city: string;
  salary: string;
  specialization: string;
  employment: string;
  experience: string;
  posted: string;
  status: VacancyStatus;
  tags: string[];
};

export type Application = {
  id: number;
  title: string;
  company: string;
  status: 'На рассмотрении' | 'Интервью' | 'Отклик отправлен';
  updated: string;
};

export type Invitation = {
  id: number;
  title: string;
  company: string;
  date: string;
  type: string;
};

export const navItems: NavItem[] = [
  { label: 'Обзор', to: '/', icon: <IconHome size={18} /> },
  { label: 'Вакансии', to: '/vacancies', icon: <IconBriefcase size={18} /> },
  { label: 'Резюме', to: '/#resume', icon: <IconFileText size={18} /> },
  { label: 'Профиль', to: '/#profile', icon: <IconUser size={18} /> },
  { label: 'Сообщения', to: '/#messages', icon: <IconMessage size={18} /> },
  { label: 'Аналитика', to: '/#analytics', icon: <IconChartBar size={18} /> },
  { label: 'Настройки', to: '/#settings', icon: <IconSettings size={18} /> },
];

export const vacancies: Vacancy[] = [
  {
    id: 1,
    title: 'Видеомонтажер',
    company: 'АНО «АртМастерс»',
    city: 'Москва',
    salary: '90 000 - 100 000 руб.',
    specialization: 'Монтаж',
    employment: 'Полная занятость',
    experience: '1-3 года',
    posted: 'Сегодня',
    status: 'available',
    tags: ['Premiere Pro', 'After Effects', 'Shorts'],
  },
  {
    id: 2,
    title: 'Линейный продюсер',
    company: 'АНО «ИРИ»',
    city: 'Москва',
    salary: '111 000 - 123 123 руб.',
    specialization: 'Продюсирование',
    employment: 'Полная занятость',
    experience: '3+ года',
    posted: 'Вчера',
    status: 'available',
    tags: ['Сметы', 'Съемки', 'Команда'],
  },
  {
    id: 3,
    title: 'Графический дизайнер',
    company: 'ООО «ГПМ Партнер»',
    city: 'Москва',
    salary: 'По договоренности',
    specialization: 'Дизайн',
    employment: 'Проектная занятость',
    experience: '1-3 года',
    posted: '2 дня назад',
    status: 'review',
    tags: ['Айдентика', 'Key Visual', 'Полиграфия'],
  },
  {
    id: 4,
    title: 'Бродкаст-дизайнер',
    company: 'ООО «ГПМ Партнер»',
    city: 'Москва',
    salary: 'По договоренности',
    specialization: 'Дизайн',
    employment: 'Частичная занятость',
    experience: '1-3 года',
    posted: '3 дня назад',
    status: 'available',
    tags: ['TV package', 'Motion', 'After Effects'],
  },
  {
    id: 5,
    title: 'Моушн-дизайнер',
    company: 'ArtMasters Production',
    city: 'Санкт-Петербург',
    salary: '115 000 - 150 000 руб.',
    specialization: 'Motion',
    employment: 'Полная занятость',
    experience: '2-4 года',
    posted: '5 дней назад',
    status: 'sent',
    tags: ['2D', '3D', 'Реклама'],
  },
  {
    id: 6,
    title: 'Креативный продюсер',
    company: 'Ассоциация АртМастерс',
    city: 'Москва',
    salary: 'По договоренности',
    specialization: 'Продюсирование',
    employment: 'Проектная занятость',
    experience: '3+ года',
    posted: 'Неделю назад',
    status: 'interview',
    tags: ['Питчи', 'Культура', 'Контент'],
  },
];

export const applications: Application[] = [
  {
    id: 1,
    title: 'Графический дизайнер',
    company: 'ООО «ГПМ Партнер»',
    status: 'На рассмотрении',
    updated: 'Обновлено сегодня',
  },
  {
    id: 2,
    title: 'Моушн-дизайнер',
    company: 'ArtMasters Production',
    status: 'Отклик отправлен',
    updated: 'Обновлено вчера',
  },
  {
    id: 3,
    title: 'Креативный продюсер',
    company: 'Ассоциация АртМастерс',
    status: 'Интервью',
    updated: 'Интервью 12 июня',
  },
];

export const invitations: Invitation[] = [
  {
    id: 1,
    title: 'Видеомонтажер',
    company: 'АНО «АртМастерс»',
    date: '12 июня, 15:00',
    type: 'Онлайн-интервью',
  },
  {
    id: 2,
    title: 'Линейный продюсер',
    company: 'АНО «ИРИ»',
    date: 'До 14 июня',
    type: 'Тестовое задание',
  },
];

export const stats = [
  { label: 'Активные отклики', value: '3', icon: <IconBriefcase size={18} /> },
  { label: 'Приглашения', value: '2', icon: <IconBell size={18} /> },
  { label: 'Профиль резюме', value: '84%', icon: <IconFileText size={18} /> },
  { label: 'Новые вакансии', value: '6', icon: <IconChartBar size={18} /> },
];
