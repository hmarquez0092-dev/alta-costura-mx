import { LegalPage } from "./LegalPage";

const SECTIONS = [
  ["El sitio y las citas privadas",
    "René Fosado México presenta vestidos de gala y de ceremonia a medida. Puede explorar las colecciones y solicitar una cita privada. El sitio no cobra ni procesa pedidos en línea."],
  ["Cómo solicitar una cita",
    "Cuando el canal está disponible, el formulario prepara un mensaje para WhatsApp. Revise el texto y envíelo desde esa aplicación. La solicitud por sí sola no confirma una cita, reserva una fecha de entrega ni genera una obligación de pago."],
  ["Contratación y pagos",
    "Si desea encargar una prenda, antes de aceptar solicite la identificación y los datos de contacto del proveedor, el diseño y los materiales acordados, el precio total, los cargos adicionales, las formas de pago y las condiciones de cualquier anticipo. Conserve la propuesta aceptada y los comprobantes."],
  ["Pruebas y entrega",
    "La fecha del evento indicada en el formulario sirve para explicar su solicitud. Confirme por escrito con la firma las fechas de las pruebas, los ajustes incluidos y el lugar y plazo de entrega. El proveedor debe respetar las condiciones y los plazos ofrecidos o convenidos."],
  ["Cancelaciones y reembolsos",
    "Para cambiar o cancelar una cita, comuníquese con la firma por el canal de contacto utilizado. Si ya contrató una prenda, comunique su solicitud por un medio que deje constancia. Las condiciones particulares del encargo se aplican en la medida en que respeten sus derechos como consumidor."],
  ["Derechos de la persona consumidora",
    "Cuando la operación esté sujeta al artículo 56 de la Ley Federal de Protección al Consumidor, podrá revocar su consentimiento dentro de los cinco días hábiles siguientes a la firma del contrato o a la entrega del bien, lo que ocurra después. En ese supuesto procede el reintegro del precio pagado y los gastos de flete y seguro corresponden a la persona consumidora. Para servicios, esta regla no aplica si se prestarán en diez días hábiles o menos desde la orden de compra. Se conservan los derechos que correspondan por defectos o incumplimiento."],
  ["Ley aplicable y jurisdicción",
    "Se aplica la legislación mexicana, incluida la Ley Federal de Protección al Consumidor. Puede acudir a la Procuraduría Federal del Consumidor (Profeco) y a los tribunales competentes conforme a la ley. Estos términos no limitan esos derechos."],
];

export default function Terms() {
  return <LegalPage id="terms" title="Términos y condiciones" sections={SECTIONS} />;
}
