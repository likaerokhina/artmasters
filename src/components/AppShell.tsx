import type { PropsWithChildren } from 'react';
import {
  ActionIcon,
  Avatar,
  Burger,
  Button,
  Group,
  Modal,
  Progress,
  Text,
  TextInput,
  Tooltip,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconChevronRight,
  IconCheck,
  IconLogout,
  IconSearch,
} from '@tabler/icons-react';
import { NavLink as RouterLink, useLocation } from 'react-router-dom';
import { navItems } from '../data';

export function AppShell({ children }: PropsWithChildren) {
  const [opened, { toggle, close }] = useDisclosure(false);
  const [expanded, { toggle: toggleExpanded }] = useDisclosure(false);
  const [resumeModalOpened, { open: openResumeModal, close: closeResumeModal }] =
    useDisclosure(false);
  const location = useLocation();

  const navigation = (
    <nav
      className={`side-rail${expanded ? ' side-rail--expanded' : ''}`}
      aria-label="Основная навигация"
    >
      <RouterLink to="/" className="side-rail__brand" aria-label="ArtMasters Карьера">
        <span className="side-rail__logo">
          <span className="logo-ring" />
        </span>
        <span className="side-rail__brand-text">
          <strong>ArtMasters</strong>
          <span>Карьера</span>
        </span>
      </RouterLink>

      <button
        className="side-rail__collapse"
        type="button"
        onClick={toggleExpanded}
        aria-label={expanded ? 'Свернуть меню' : 'Раскрыть меню'}
      >
        <IconChevronRight size={15} />
      </button>

      <div className="side-rail__nav">
        {navItems.map((item) => {
          const [itemPath, itemHash = ''] = item.to.split('#');
          const active =
            item.label === 'Обзор'
              ? location.pathname === '/' && location.hash === ''
              : location.pathname === itemPath &&
                (itemHash.length === 0 || location.hash === `#${itemHash}`);

          return (
            <Tooltip key={item.label} label={item.label} position="right" disabled={expanded}>
              <RouterLink
                to={item.to}
                onClick={close}
                className={`side-rail__nav-item${active ? ' side-rail__nav-item--active' : ''}`}
                aria-label={item.label}
                aria-current={active ? 'page' : undefined}
              >
                <span className="side-rail__icon">{item.icon}</span>
                <span className="side-rail__nav-label">{item.label}</span>
              </RouterLink>
            </Tooltip>
          );
        })}
      </div>

      <Tooltip label="Выйти" position="right" disabled={expanded}>
        <button className="side-rail__logout" aria-label="Выйти">
          <span className="side-rail__icon">
            <IconLogout size={18} />
          </span>
          <span className="side-rail__nav-label">Выйти</span>
        </button>
      </Tooltip>
    </nav>
  );

  return (
    <div className={`app${expanded ? ' app--sidebar-expanded' : ''}`}>
      <aside className="app__sidebar">{navigation}</aside>

      {opened ? (
        <div className="mobile-nav" onClick={close} role="presentation">
          <div className="mobile-nav__panel" onClick={(event) => event.stopPropagation()}>
            {navigation}
          </div>
        </div>
      ) : null}

      <div className="workspace">
        <header className="topbar">
          <Group gap={12} wrap="nowrap" className="topbar__left">
            <Burger opened={opened} onClick={toggle} hiddenFrom="md" aria-label="Открыть меню" />
            <div className="topbar__search-shell">
              <TextInput
                className="topbar__search"
                placeholder="Поиск по сайту"
                aria-label="Поиск по платформе"
              />
              <ActionIcon className="topbar__search-button" size={40} aria-label="Искать">
                <IconSearch size={19} />
              </ActionIcon>
            </div>
          </Group>

          <div className="topbar__right">
            <Button className="topbar__primary" onClick={openResumeModal}>
              Обновить резюме
            </Button>
            <Tooltip label="Графический дизайнер" position="bottom">
              <button type="button" className="topbar__profile" aria-label="Профиль: Илья Федотов">
                <Avatar
                  className="topbar__avatar"
                  size={36}
                  radius="xl"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"
                />
                <span className="topbar__profile-name">Илья Федотов</span>
              </button>
            </Tooltip>
          </div>
        </header>

        <main className="workspace__content">{children}</main>
      </div>

      <Modal
        opened={resumeModalOpened}
        onClose={closeResumeModal}
        title="Обновить резюме"
        centered
        radius="lg"
        size="md"
      >
        <div className="resume-modal">
          <div className="resume-modal__score">
            <span>Готовность профиля</span>
            <strong>84%</strong>
          </div>
          <Progress value={84} className="profile-card__progress" size={8} radius="xl" />
          <div className="resume-modal__list">
            <Text>
              <IconCheck size={16} />
              Контакты и специализация заполнены
            </Text>
            <Text>
              <IconCheck size={16} />
              Портфолио добавлено
            </Text>
            <Text c="dimmed">Добавьте 2 кейса и обновите опыт, чтобы улучшить выдачу.</Text>
          </div>
          <Group justify="flex-end" gap={10}>
            <Button variant="default" onClick={closeResumeModal}>
              Позже
            </Button>
            <Button className="topbar__primary" onClick={closeResumeModal}>
              Перейти к резюме
            </Button>
          </Group>
        </div>
      </Modal>
    </div>
  );
}
