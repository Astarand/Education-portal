"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PackageScriptLoader() {
  const pathname = usePathname();

  useEffect(() => {
    let disposed = false;
    let resizeHandler;

    const loadExternalScript = (src, marker, forceReload = false) =>
      new Promise((resolve, reject) => {
        if (marker && forceReload) {
          document
            .querySelectorAll(`script[${marker}="true"]`)
            .forEach((node) => node.remove());
        }

        if (marker && document.querySelector(`script[${marker}="true"]`)) {
          resolve();
          return;
        }

        const script = document.createElement("script");
        script.src = src;
        script.async = false;
        if (marker) {
          script.setAttribute(marker, "true");
        }
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.body.appendChild(script);
      });

    const applySidebarScrollFallback = () => {
      const innerSidebar = document.querySelector(".sidebar .sidebar-inner");
      if (!innerSidebar) {
        return;
      }

      const sidebarHeight = Math.max(window.innerHeight - 60, 320);
      innerSidebar.style.maxHeight = `${sidebarHeight}px`;
      innerSidebar.style.overflowY = "auto";
    };

    const ensurePluginFallbacks = ($) => {
      if (typeof $.fn.waypoint !== "function") {
        $.fn.waypoint = function waypointFallback(handler) {
          if (typeof handler === "function") {
            handler.call(this);
          }
          return this;
        };
      }

      if (typeof $.fn.select2 !== "function") {
        $.fn.select2 = function select2Fallback() {
          return this;
        };
      }

      if (typeof $.fn.slimScroll !== "function") {
        $.fn.slimScroll = function slimScrollFallback() {
          return this;
        };
      }

      if (typeof $.fn.owlCarousel !== "function") {
        $.fn.owlCarousel = function owlCarouselFallback() {
          return this;
        };
      }

      if (typeof $.fn.counterUp !== "function") {
        $.fn.counterUp = function counterUpFallback() {
          return this;
        };
      }

      if (typeof $.fn.datetimepicker !== "function") {
        $.fn.datetimepicker = function datetimepickerFallback() {
          return this;
        };
      }
    };

    const initDashboardCharts = () => {
      if (!pathname?.startsWith("/super-admin") || !window.ApexCharts) {
        return;
      }

      const renderChart = (id, options) => {
        const element = document.getElementById(id);
        if (!element) {
          return;
        }

        element.innerHTML = "";
        const chart = new window.ApexCharts(element, options);
        chart.render();
      };

      renderChart("fees-chart", {
        chart: { type: "bar", height: 280, toolbar: { show: false } },
        series: [{ name: "Fees", data: [18, 24, 20, 28, 22, 30, 26, 32] }],
        xaxis: {
          categories: ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8"],
        },
        colors: ["#3d5ee1"],
      });

      const donutOptions = {
        chart: { type: "donut", height: 180 },
        labels: ["Present", "Absent", "Late"],
        series: [78, 15, 7],
        legend: { show: false },
        dataLabels: { enabled: false },
        colors: ["#22c55e", "#ef4444", "#f59e0b"],
      };

      renderChart("student-chart", donutOptions);
      renderChart("teacher-chart", donutOptions);
      renderChart("staff-chart", donutOptions);

      renderChart("class-chart", {
        chart: { type: "radialBar", height: 220 },
        series: [72],
        labels: ["Class Performance"],
        colors: ["#3d5ee1"],
      });

      renderChart("total-earning", {
        chart: {
          type: "area",
          height: 90,
          sparkline: { enabled: true },
          toolbar: { show: false },
        },
        series: [{ data: [12, 16, 14, 20, 18, 24, 22] }],
        stroke: { curve: "smooth", width: 2 },
        colors: ["#3d5ee1"],
      });

      renderChart("total-expenses", {
        chart: {
          type: "area",
          height: 90,
          sparkline: { enabled: true },
          toolbar: { show: false },
        },
        series: [{ data: [10, 14, 12, 16, 15, 19, 17] }],
        stroke: { curve: "smooth", width: 2 },
        colors: ["#ef4444"],
      });
    };

    const initialize = async () => {
      const optionalImport = async (loader, onResolved) => {
        try {
          const mod = await loader();
          if (onResolved) {
            onResolved(mod);
          }
        } catch {
          // Non-critical template plugins may be unavailable on some routes.
        }
      };

      if (!window.__templateCorePromise) {
        window.__templateCorePromise = (async () => {
          const jqueryModule = await import("jquery");
          const $ = jqueryModule.default;
          window.$ = $;
          window.jQuery = $;

          const momentModule = await import("moment");
          window.moment = momentModule.default;

          const bootstrapModule =
            await import("bootstrap/dist/js/bootstrap.bundle.min.js");
          window.bootstrap = bootstrapModule;

          await optionalImport(() => import("daterangepicker"));
          await optionalImport(
            () => import("eonasdan-bootstrap-datetimepicker"),
          );
          await optionalImport(() => import("datatables.net-bs5"));
          await optionalImport(() => import("jquery-slimscroll"));
          await optionalImport(
            () => import("select2/dist/js/select2.full.min.js"),
          );
          await optionalImport(
            () => import("waypoints/lib/jquery.waypoints.min.js"),
          );
          await optionalImport(() => import("owl.carousel"));
          await optionalImport(() => import("jquery.counterup"));
          await optionalImport(() => import("jquery-countdown"));
          await optionalImport(
            () =>
              import("theia-sticky-sidebar/dist/theia-sticky-sidebar.umd.js"),
          );
          await optionalImport(
            () => import("summernote/dist/summernote-bs4.min.js"),
          );
          await optionalImport(
            () => import("clipboard"),
            (mod) => {
              window.Clipboard = mod.default;
            },
          );
          await optionalImport(
            () => import("file-upload-with-preview"),
            (mod) => {
              window.FileUploadWithPreview = mod.default;
            },
          );

          await optionalImport(
            () => import("apexcharts"),
            (mod) => {
              window.ApexCharts = mod.default;
            },
          );

          const featherModule = await import("feather-icons");
          window.feather = featherModule.default;
          globalThis.feather = featherModule.default;

          ensurePluginFallbacks($);
        })();
      }

      await window.__templateCorePromise;
      if (disposed) {
        return;
      }

      const $ = window.$;
      ensurePluginFallbacks($);

      await loadExternalScript(
        `/assets/js/script.js?ts=${Date.now()}`,
        "data-template-script",
        true,
      );

      if (window.feather?.replace) {
        window.feather.replace();
      }

      if (pathname?.startsWith("/super-admin")) {
        applySidebarScrollFallback();
        resizeHandler = applySidebarScrollFallback;
        window.addEventListener("resize", resizeHandler);
        initDashboardCharts();
      }
    };

    initialize();

    return () => {
      disposed = true;
      if (resizeHandler) {
        window.removeEventListener("resize", resizeHandler);
      }
    };
  }, [pathname]);

  return null;
}
