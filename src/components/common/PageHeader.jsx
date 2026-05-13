import Link from 'next/link';





export default function PageHeader({ title, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
      <div className="my-auto mb-2">
        <h3 className="page-title mb-1">{title}</h3>
        <nav>
          <ol className="breadcrumb mb-0">
            {breadcrumbs.map((item, index) => (
              <li 
                key={index} 
                className={`breadcrumb-item ${item.active ? 'active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
              >
                {item.href ? (
                  <Link href={item.href}>{item.label}</Link>
                ) : (
                  item.label
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
