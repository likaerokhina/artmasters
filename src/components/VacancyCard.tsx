import { Badge, Button, Group, Text } from '@mantine/core';
import {
  IconArrowUpRight,
  IconBriefcase,
  IconClock,
  IconMapPin,
} from '@tabler/icons-react';
import type { Vacancy, VacancyStatus } from '../data';

const statusMeta: Record<VacancyStatus, { label: string; className: string }> = {
  available: { label: 'Можно откликнуться', className: 'status status--available' },
  sent: { label: 'Отклик отправлен', className: 'status status--sent' },
  review: { label: 'На рассмотрении', className: 'status status--review' },
  interview: { label: 'Интервью', className: 'status status--interview' },
};

type VacancyCardProps = {
  vacancy: Vacancy;
};

export function VacancyCard({ vacancy }: VacancyCardProps) {
  const status = statusMeta[vacancy.status];

  return (
    <article className="vacancy-card">
      <div className="vacancy-card__main">
        <Text className="vacancy-card__title">{vacancy.title}</Text>
        <Text className="vacancy-card__company">{vacancy.company}</Text>

        <Group gap={14} className="vacancy-card__meta">
          <span>
            <IconMapPin size={16} />
            {vacancy.city}
          </span>
          <span>
            <IconBriefcase size={16} />
            {vacancy.employment}
          </span>
          <span>
            <IconClock size={16} />
            {vacancy.experience}
          </span>
        </Group>

        <Group gap={6} className="vacancy-card__tags">
          {vacancy.tags.map((tag) => (
            <Badge key={tag} variant="light" className="tag">
              {tag}
            </Badge>
          ))}
        </Group>
      </div>

      <div className="vacancy-card__side">
        <div className="vacancy-card__salary-block">
          <span>Зарплата</span>
          <Text className="vacancy-card__salary">{vacancy.salary}</Text>
        </div>
        <span className={status.className}>{status.label}</span>
        <Text className="vacancy-card__posted">{vacancy.posted}</Text>
        <Button
          className={vacancy.status === 'available' ? 'action-button' : undefined}
          variant={vacancy.status === 'available' ? 'filled' : 'default'}
          rightSection={<IconArrowUpRight size={16} />}
        >
          {vacancy.status === 'available' ? 'Откликнуться' : 'Открыть'}
        </Button>
      </div>
    </article>
  );
}
