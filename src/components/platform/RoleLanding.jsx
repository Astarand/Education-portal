export default function RoleLanding({ title, summary }) {
  return (
    <section className="role-landing">
      <h2>{title} Dashboard</h2>
      <p>{summary}</p>
      <div className="role-landing__cards">
        <article>
          <h3>Overview</h3>
          <p>High-level metrics and quick insights will appear here.</p>
        </article>
        <article>
          <h3>Tasks</h3>
          <p>Pending actions for this role will appear here.</p>
        </article>
        <article>
          <h3>Notifications</h3>
          <p>Role-specific updates and announcements will appear here.</p>
        </article>
      </div>
    </section>
  );
}
