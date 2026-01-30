import "./PageShell.css";

/**
 * PageShell component - main layout wrapper
 */
export function PageShell({ children, className = "" }) {
  return <div className={`page-shell ${className}`}>{children}</div>;
}

/**
 * PageHeader component
 */
export function PageHeader({ title, subtitle, actions, children }) {
  return (
    <header className="page-header">
      <div className="page-header__content">
        <div className="page-header__text">
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
        </div>
        {actions && <div className="page-header__actions">{actions}</div>}
      </div>
      {children}
    </header>
  );
}

/**
 * PageContent component
 */
export function PageContent({ children, className = "" }) {
  return <main className={`page-content ${className}`}>{children}</main>;
}

export default PageShell;
