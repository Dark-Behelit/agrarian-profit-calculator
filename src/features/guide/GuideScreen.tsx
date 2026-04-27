import { Card } from '../../components/Card';

export const GuideScreen = () => (
  <div className="space-y-4">
    <Card title="Guía rápida" subtitle="Primer filtro y análisis más profundo en una sola app.">
      <div className="space-y-3 text-sm text-slate-700">
        <p>
          Esta herramienta te ayuda a evaluar fincas e inversiones agrarias en invernaderos con un cálculo rápido y un análisis detallado por escenarios.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <h3 className="font-semibold text-slate-900">Cálculo rápido</h3>
            <p>Vista única para decidir en minutos si una oportunidad es apta, dudosa o no apta.</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <h3 className="font-semibold text-slate-900">Análisis detallado</h3>
            <p>Desglose completo de compra, inversión, costes y escenarios pesimista/base/optimista.</p>
          </div>
        </div>
      </div>
    </Card>

    <Card title="Leyenda visual">
      <ul className="space-y-2 text-sm text-slate-700">
        <li><span className="font-semibold text-slate-900">Campos editables:</span> entradas con fondo blanco y borde gris.</li>
        <li><span className="font-semibold text-slate-900">Resultados automáticos:</span> tarjetas de resultado en gris suave o verde.</li>
        <li>
          <span className="font-semibold text-slate-900">Semáforo:</span> verde (Apta), amarillo (Dudosa), rojo (No apta).
        </li>
      </ul>
    </Card>
  </div>
);
