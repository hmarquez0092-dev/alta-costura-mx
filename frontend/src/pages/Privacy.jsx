import { LegalPage } from "./LegalPage";

const SECTIONS = [
  ["Responsable", "René Fosado México es responsable del tratamiento de los datos personales que usted comparte a través de este sitio."],
  ["Datos que se solicitan", "Nombre, teléfono, correo electrónico, ciudad, tipo y fecha del evento, tipo de vestido, diseño de interés y comentarios, únicamente cuando usted los escribe en el formulario de citas privadas."],
  ["Cómo se usan", "El formulario no almacena sus datos en este sitio: al enviarlo, se redacta un mensaje que usted mismo envía por WhatsApp. Los datos se utilizan sólo para atender su solicitud de cita y dar seguimiento a su consulta."],
  ["Transferencias", "Sus datos no se venden ni se comparten con terceros para fines distintos a la atención de su solicitud. El envío del mensaje está sujeto también a las políticas de privacidad de WhatsApp."],
  ["Derechos ARCO", "Usted puede solicitar el acceso, rectificación, cancelación u oposición al tratamiento de sus datos, así como revocar su consentimiento, a través de los medios de contacto publicados en este sitio."],
  ["Cambios a este aviso", "Cualquier modificación a este aviso de privacidad se publicará en esta misma página."],
];

export default function Privacy() {
  return <LegalPage id="privacy" title="Aviso de privacidad" sections={SECTIONS} />;
}
