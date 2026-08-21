function DashboardSummary({ usersCount }) {
  return (
    <section>
      <div className="row g-3">
        <div className="col-12 col-lg-4">
          <article className="card shadow-sm border-0 h-100 main-content-card summary-card-strong">
            <div className="card-body p-4">
              <p className="display-6 fw-bold mb-2 d-flex align-items-center gap-2">
                <span className="metric-icon bg-primary-subtle text-primary-emphasis">
                  <i className="bi bi-people" aria-hidden="true" />
                </span>
                {usersCount}
              </p>
              <p className="text-body-secondary mb-0">Usuarios registrados</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default DashboardSummary
