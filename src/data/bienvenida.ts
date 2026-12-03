export const secciones = [
	{ id: 'mensaje', titulo: 'Mensaje' },
	{ id: 'valores', titulo: 'Valores' },
	{ id: 'primeros-pasos', titulo: 'Primeros pasos' },
	{ id: 'horarios', titulo: 'Horarios' },
	{ id: 'herramientas', titulo: 'Herramientas' },
];

// tipo: 'Acceso' = cuenta que se solicita · 'Instalación' = programa que se instala en su equipo
export const herramientas = [
	{
		categoria: 'Correo y calendario',
		items: [
			{
				nombre: 'Correo corporativo',
				tipo: 'Acceso',
				texto: 'Cuenta de correo de la empresa para todas las comunicaciones formales.',
			},
			{
				nombre: 'Calendario compartido',
				tipo: 'Acceso',
				texto: 'Para agendar reuniones, revisar la disponibilidad del equipo y recibir invitaciones.',
			},
		],
	},
	{
		categoria: 'Comunicación',
		items: [
			{
				nombre: 'Chat interno',
				tipo: 'Acceso',
				texto: 'Canal principal para coordinarse día a día con su tutor/a y el equipo.',
			},
			{
				nombre: 'Videollamadas',
				tipo: 'Acceso',
				texto: 'Reuniones de seguimiento, presentaciones y trabajo remoto.',
			},
			{
				nombre: 'Discord',
				tipo: 'Acceso',
				texto: 'Servidor del equipo para conversar, compartir avances y conectarse a canales de voz.',
			},
		],
	},
	{
		categoria: 'Código y desarrollo',
		items: [
			{
				nombre: 'Git y repositorio',
				tipo: 'Acceso',
				texto: 'Control de versiones y repositorio donde se aloja el código de los proyectos.',
			},
			{
				nombre: 'Visual Studio Code',
				tipo: 'Instalación',
				texto: 'Editor de código que utilizará para desarrollar.',
			},
			{
				nombre: 'Node.js',
				tipo: 'Instalación',
				texto: 'Entorno necesario para ejecutar y compilar los proyectos web.',
			},
			{
				nombre: 'Claude',
				tipo: 'Acceso',
				texto: 'Asistente de IA para apoyar el desarrollo, revisar código y resolver dudas técnicas.',
			},
		],
	},
];

// Jornada y colación confirmadas. Revisar el texto de "Reuniones" e "Inasistencias".
export const horarios = [
	{
		titulo: 'Jornada de práctica',
		resumen: 'Lunes a jueves · 09:00 a 18:00 | Viernes · 09:00 a 16:30',
		detalle: [
			'De lunes a jueves la jornada es de 09:00 a 18:00.',
			'Los viernes la jornada termina a las 16:30.',
			'Se espera puntualidad al inicio de la jornada.',
			'La asistencia se registra diariamente al llegar y al retirarse.',
			'Cualquier ajuste de horario debe coordinarse previamente con su tutor o tutora.',
		],
	},
	{
		titulo: 'Horario de colación',
		resumen: '13:00 a 14:00',
		detalle: [
			'Dispone de una hora para almorzar.',
			'Puede utilizar los espacios comunes habilitados para ello.',
		],
	},
	{
		titulo: 'Reuniones de seguimiento',
		resumen: 'Una vez por semana con su tutor/a',
		detalle: [
			'Revisaremos avances, dificultades y próximos objetivos.',
			'El día y la hora se acordarán durante la primera semana.',
		],
	},
	{
		titulo: 'Inasistencias y permisos',
		resumen: 'Avisar con anticipación',
		detalle: [
			'Informe cualquier ausencia a su tutor/a lo antes posible.',
			'Las inasistencias por motivos de salud deben justificarse con el documento correspondiente.',
			'Los días feriados no se considera jornada de práctica.',
		],
	},
];

export const valores = [
	{
		titulo: 'Excelencia',
		texto: 'Buscamos la calidad en cada entrega, cuidando los detalles y aprendiendo de cada desafío.',
	},
	{
		titulo: 'Integridad',
		texto: 'Actuamos con honestidad, responsabilidad y respeto hacia nuestros clientes y colaboradores.',
	},
	{
		titulo: 'Colaboración',
		texto: 'Creemos en el trabajo en equipo y en compartir el conocimiento para crecer juntos.',
	},
	{
		titulo: 'Aprendizaje continuo',
		texto: 'Fomentamos la curiosidad y el desarrollo profesional como parte de nuestra cultura.',
	},
];

export const pasos = [
	{
		numero: '01',
		titulo: 'Inducción',
		texto: 'Conocerá la organización, nuestras áreas de trabajo y las políticas internas que guían nuestro quehacer.',
	},
	{
		numero: '02',
		titulo: 'Asignación de tutor',
		texto: 'Se le asignará un tutor o tutora que acompañará su proceso y resolverá sus dudas durante la práctica.',
	},
	{
		numero: '03',
		titulo: 'Plan de práctica',
		texto: 'Definiremos en conjunto objetivos, tareas y plazos acordes a su formación y a los proyectos vigentes.',
	},
	{
		numero: '04',
		titulo: 'Seguimiento y evaluación',
		texto: 'Realizaremos reuniones periódicas de retroalimentación para apoyar su crecimiento profesional.',
	},
];
