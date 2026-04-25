import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

interface AppLayoutProps {
    children: ReactNode;
}

function getNavClassName({ isActive }: { isActive: boolean }): string {
    return isActive ? 'nav-link active' : 'nav-link';
}

export function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className="spa-shell min-vh-100">
            <header className="site-header navbar navbar-expand-lg navbar-dark shadow-sm">
                <div className="container py-2">
                    <a className="navbar-brand fw-semibold d-flex align-items-center gap-2" href="#/catalog">
                        <span className="badge text-bg-light text-primary rounded-pill p-2">
                            <i className="bi bi-speedometer2 fs-5" />
                        </span>
                        <span>AutoMarket</span>
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#spaMainNav"
                        aria-controls="spaMainNav"
                        aria-expanded="false"
                        aria-label="Переключить меню"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <nav className="collapse navbar-collapse" id="spaMainNav">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1">
                            <li className="nav-item">
                                <NavLink className={getNavClassName} to="/catalog">
                                    <i className="bi bi-grid-1x2 me-1" />Каталог
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={getNavClassName} to="/cars/new">
                                    <i className="bi bi-plus-circle me-1" />Добавить
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={getNavClassName} to="/purchases">
                                    <i className="bi bi-bag-check me-1" />Покупки
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={getNavClassName} to="/subscriptions">
                                    <i className="bi bi-bell me-1" />Подписки
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="./profile.html">
                                    <i className="bi bi-person-circle me-1" />Профиль
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="./login.html">
                                    <i className="bi bi-box-arrow-in-right me-1" />Вход
                                </a>
                            </li>
                        </ul>

                        <div className="header-user-card ms-lg-3 mt-3 mt-lg-0">
                            <div className="header-user-name">Damir Magdeev</div>
                            <div className="header-user-meta">damirmagdeev1054@gmail.com</div>
                        </div>
                    </nav>
                </div>
            </header>

            <main className="container py-4 py-lg-5">{children}</main>
        </div>
    );
}
