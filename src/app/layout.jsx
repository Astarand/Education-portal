import Script from "next/script";

export const metadata = {
  title: "MEPSC Dashboard",
  description: "Management Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Bootstrap CSS */}
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        {/* Feather CSS */}
        <link
          rel="stylesheet"
          href="/assets/plugins/icons/feather/feather.css"
        />
        {/* animation CSS */}
        <link rel="stylesheet" href="/assets/css/animate.css" />
        {/* Datatable CSS */}
        <link
          rel="stylesheet"
          href="/assets/css/dataTables.bootstrap5.min.css"
        />
        {/* Tabler Icon CSS */}
        <link
          rel="stylesheet"
          href="/assets/plugins/tabler-icons/tabler-icons.css"
        />
        {/* Daterangepikcer CSS */}
        <link
          rel="stylesheet"
          href="/assets/plugins/daterangepicker/daterangepicker.css"
        />
        {/* Select2 CSS */}
        <link
          rel="stylesheet"
          href="/assets/plugins/select2/css/select2.min.css"
        />
        {/* Fontawesome CSS */}
        <link
          rel="stylesheet"
          href="/assets/plugins/fontawesome/css/fontawesome.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/plugins/fontawesome/css/all.min.css"
        />
        {/* Datetimepicker CSS */}
        <link
          rel="stylesheet"
          href="/assets/css/bootstrap-datetimepicker.min.css"
        />
        {/* Owl Carousel CSS */}
        <link
          rel="stylesheet"
          href="/assets/plugins/owlcarousel/owl.carousel.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/plugins/owlcarousel/owl.theme.default.min.css"
        />
        {/* Main CSS */}
        <link rel="stylesheet" href="/assets/css/style.css" />

        {/* Core Dependencies */}
        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/moment.js" strategy="beforeInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />
        
        {/* Datatable JS */}
        <Script
          src="/assets/js/jquery.dataTables.min.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/assets/js/dataTables.bootstrap5.min.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        {children}

        {/* Daterangepicker JS */}
        <Script
          src="/assets/plugins/daterangepicker/daterangepicker.js"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/js/bootstrap-datetimepicker.min.js"
          strategy="afterInteractive"
        />

        {/* Feather Icon JS */}
        <Script src="/assets/js/feather.min.js" strategy="afterInteractive" />

        {/* Slimscroll JS */}
        <Script
          src="/assets/js/jquery.slimscroll.min.js"
          strategy="afterInteractive"
        />

        {/* Select2 JS */}
        <Script
          src="/assets/plugins/select2/js/select2.min.js"
          strategy="afterInteractive"
        />

        {/* Owl Carousel JS */}
        <Script
          src="/assets/plugins/owlcarousel/owl.carousel.min.js"
          strategy="afterInteractive"
        />

        {/* Apex Charts */}
        <Script
          src="/assets/plugins/apexchart/apexcharts.min.js"
          strategy="afterInteractive"
        />

        {/* Counter Up */}
        <Script
          src="/assets/plugins/countup/jquery.waypoints.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/plugins/countup/jquery.counterup.min.js"
          strategy="afterInteractive"
        />

        {/* Custom JS */}
        <Script src="/assets/js/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
