import { startTransition, useDeferredValue, useMemo, useState } from 'react';
import {
  Button,
  Checkbox,
  Group,
  NumberInput,
  Select,
  Text,
  TextInput,
} from '@mantine/core';
import { IconSearch, IconX } from '@tabler/icons-react';
import { vacancies } from '../data';
import { VacancyCard } from '../components/VacancyCard';

const specializations = ['Все', 'Дизайн', 'Motion', 'Монтаж', 'Продюсирование'];
const employment = ['Любая', 'Полная занятость', 'Проектная занятость', 'Частичная занятость'];
const experience = ['Любой', '1-3 года', '2-4 года', '3+ года'];

export function VacanciesPage() {
  const [query, setQuery] = useState('');
  const [specialization, setSpecialization] = useState<string | null>('Все');
  const [employmentValue, setEmploymentValue] = useState<string | null>('Любая');
  const [experienceValue, setExperienceValue] = useState<string | null>('Любой');
  const [salaryFrom, setSalaryFrom] = useState<string | number>('');
  const [onlyActive, setOnlyActive] = useState(false);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    const numericSalary =
      typeof salaryFrom === 'number' ? salaryFrom : Number.parseInt(salaryFrom, 10);

    return vacancies.filter((vacancy) => {
      const searchSource = [
        vacancy.title,
        vacancy.company,
        vacancy.city,
        vacancy.specialization,
        vacancy.tags.join(' '),
      ]
        .join(' ')
        .toLowerCase();

      const salaryNumbers = vacancy.salary.replace(/\s+/g, '').match(/\d+/g) ?? [];
      const hasSalaryMatch =
        !Number.isFinite(numericSalary) ||
        vacancy.salary.toLowerCase().includes('договор') ||
        salaryNumbers.some((part) => Number.parseInt(part, 10) >= numericSalary);

      return (
        (normalized.length === 0 || searchSource.includes(normalized)) &&
        (specialization === 'Все' || vacancy.specialization === specialization) &&
        (employmentValue === 'Любая' || vacancy.employment === employmentValue) &&
        (experienceValue === 'Любой' || vacancy.experience === experienceValue) &&
        (!onlyActive || vacancy.status === 'available') &&
        hasSalaryMatch
      );
    });
  }, [deferredQuery, employmentValue, experienceValue, onlyActive, salaryFrom, specialization]);

  const resetFilters = () => {
    setQuery('');
    setSpecialization('Все');
    setEmploymentValue('Любая');
    setExperienceValue('Любой');
    setSalaryFrom('');
    setOnlyActive(false);
  };

  return (
    <div className="page">
      <header className="page-title-row page-title-row--vacancies">
        <div>
          <h1>
            Вакансии <span>(найдено {filtered.length} вакансий)</span>
          </h1>
        </div>
        <Button className="outline-button" variant="outline">
          Мои отклики
        </Button>
      </header>

      <div className="vacancy-layout">
        <aside className="filter-card" aria-label="Фильтры вакансий">
          <Group justify="space-between" mb={22}>
            <h2>Фильтры</h2>
            <Button
              className="filter-reset-button"
              variant="default"
              size="xs"
              leftSection={<IconX size={14} />}
              onClick={resetFilters}
            >
              Сбросить
            </Button>
          </Group>

          <div className="filter-stack">
            <TextInput
              label="Поиск"
              placeholder="Дизайнер, монтаж, компания"
              leftSection={<IconSearch size={16} />}
              value={query}
              onChange={(event) => {
                const next = event.currentTarget.value;
                startTransition(() => setQuery(next));
              }}
            />
            <Select
              label="Специализация"
              data={specializations}
              value={specialization}
              onChange={setSpecialization}
            />
            <NumberInput
              label="Зарплата от"
              placeholder="100000"
              value={salaryFrom}
              onChange={setSalaryFrom}
              hideControls
            />
            <Checkbox
              checked={onlyActive}
              label="Только вакансии без отклика"
              onChange={(event) => setOnlyActive(event.currentTarget.checked)}
            />
            <Select
              label="Занятость"
              data={employment}
              value={employmentValue}
              onChange={setEmploymentValue}
            />
            <Select
              label="Опыт работы"
              data={experience}
              value={experienceValue}
              onChange={setExperienceValue}
            />
          </div>
        </aside>

        <section className="vacancy-results">
          <Group justify="space-between" align="center" mb={18}>
            <div>
              <h2>Подходящие вакансии</h2>
              <Text className="muted-text">Список сохранен в привычной структуре карьерного сайта</Text>
            </div>
            <Select
              aria-label="Сортировка"
              data={['По релевантности', 'По дате', 'По зарплате']}
              defaultValue="По релевантности"
              w={190}
            />
          </Group>

          <div className="vacancy-list">
            {filtered.map((vacancy) => (
              <VacancyCard key={vacancy.id} vacancy={vacancy} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
