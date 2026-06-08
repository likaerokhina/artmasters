import { Button, Group, Text } from '@mantine/core';
import {
  IconArrowRight,
  IconCalendarEvent,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { applications, invitations, vacancies } from '../data';
import { VacancyCard } from '../components/VacancyCard';

export function DashboardPage() {
  const recommended = vacancies.slice(0, 3);

  return (
    <div className="page page--dashboard">
      <header className="page-title-row">
        <div>
          <Text className="page-kicker">Личный кабинет</Text>
          <h1>Мои возможности</h1>
        </div>
        <Group gap={12} align="center" className="page-title-actions">
          <Button component={Link} to="/vacancies" className="gradient-button">
            Смотреть вакансии
          </Button>
        </Group>
      </header>

      <div className="dashboard-cards">
        <section className="dashboard-card dashboard-card--primary">
          <Group justify="space-between" align="flex-start" mb={18}>
            <div>
              <h2>Мои отклики</h2>
              <Text className="muted-text">3 активные заявки</Text>
            </div>
            <Button component={Link} to="/vacancies" variant="outline" className="outline-button">
              Все отклики
            </Button>
          </Group>

          <div className="application-list">
            {applications.map((item) => (
              <div className="application-row" key={item.id}>
                <div>
                  <Text className="application-row__title">{item.title}</Text>
                  <Text className="application-row__meta">{item.company}</Text>
                </div>
                <span className="soft-status">{item.status}</span>
                <Text className="application-row__date">{item.updated}</Text>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-card">
          <Group justify="space-between" align="flex-start" mb={18}>
            <div>
              <h2>Мои приглашения</h2>
              <Text className="muted-text">Ближайшие шаги</Text>
            </div>
            <IconCalendarEvent size={24} />
          </Group>

          <div className="invite-list">
            {invitations.map((item) => (
              <div className="invite-item" key={item.id}>
                <Text className="invite-item__title">{item.title}</Text>
                <Text className="invite-item__meta">{item.company}</Text>
                <Text className="invite-item__date">
                  {item.type} · {item.date}
                </Text>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="dashboard-secondary">
        <section className="section-card section-card--wide">
          <Group justify="space-between" align="flex-start" mb={14}>
            <div>
              <h2>Рекомендованные вакансии</h2>
              <Text className="muted-text">Подборка по текущему резюме и специализации</Text>
            </div>
            <Group gap={12} align="center">
              <Button component={Link} to="/vacancies" variant="outline" className="outline-button">
                Открыть каталог
                <IconArrowRight size={16} />
              </Button>
            </Group>
          </Group>

          <div className="vacancy-list">
            {recommended.map((vacancy) => (
              <VacancyCard key={vacancy.id} vacancy={vacancy} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
