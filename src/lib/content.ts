/* `as const satisfies`: Icon-Namen bleiben exakt typisiert, ein Tippfehler fällt in `yarn check` auf */
type Service = {
	icon: string;
	title: string;
	text: string;
};

type Leistungsblock = { title: string; items: Service[] };

export const leistungsIntro =
	'Für unterschiedlichste Auftraggeber, vom Konzern bis zum kleinen Unternehmen, bieten wir individuelle Lösungen. Als innovatives Dialog- und Service-Center bedienen wir nicht nur alle Kommunikationskanäle, sondern sind auch in der Lage, die notwendige Technik (Programmierung) bereitzustellen.';

export const leistungen = [
	{
		title: 'Inbound',
		items: [
			{
				icon: 'Languages',
				title: 'Multilingual',
				text: 'Unsere Mitarbeiter kommunizieren für Sie in allen europäischen Sprachen'
			},
			{
				icon: 'PhoneCall',
				title: 'Zentrale Vermittlung',
				text: 'Wir agieren als Ihre Telefonzentrale, national wie international'
			},
			{
				icon: 'ClipboardList',
				title: 'Sekretariatsservice',
				text: 'Wir übernehmen Ihre komplette Kommunikation'
			},
			{
				icon: 'Headphones',
				title: 'Kundenservice',
				text: 'Entlasten Sie Ihre Mitarbeiter, indem wir für Sie die eingehenden Anfragen filtern und im 1st Level direkt beantworten'
			},
			{
				icon: 'Briefcase',
				title: 'Backoffice',
				text: 'Wir übernehmen auf Wunsch nicht nur die telefonische und schriftliche Bearbeitung der Kundenanliegen, sondern auch die vollständige Bearbeitung mit allen nachgelagerten internen und externen Prozessbeteiligten'
			},
			{
				icon: 'Network',
				title: 'IT Support',
				text: 'Wir übernehmen den 1st und 2nd Level Support bis hin zur direkten Aufschaltung auf externe Systeme. Außerdem erstellen wir Ihnen auf Wunsch individuelle Anwendungen, ganz nach Ihren Anforderungen'
			},
			{
				icon: 'Layers',
				title: 'BPO',
				text: 'Auf Wunsch können Sie eine ganze Abteilung outsourcen, behalten aber jederzeit den direkten Überblick über jeden von uns getätigten Prozessschritt'
			}
		]
	},
	{
		title: 'Outbound',
		items: [
			{
				icon: 'TrendingUp',
				title: 'Vertriebsunterstützung',
				text: 'Wir übernehmen, wenn gewünscht, Budgetverantwortung und bauen Vertriebskanäle auf'
			},
			{
				icon: 'Smile',
				title: 'Kundenzufriedenheitsanalyse',
				text: 'Umfragen und deren Auswertung erledigen wir schnell und zuverlässig in allen europäischen Sprachen'
			},
			{
				icon: 'Eye',
				title: 'Mysterycalls',
				text: 'Überprüfen Sie die Einhaltung Ihrer Prozessvorgaben an allen externen Kontaktpunkten'
			},
			{
				icon: 'ChartBar',
				title: 'Marktforschung',
				text: 'Wir führen für Sie Studien im Bereich Marktpotentialanalyse und verwandten Bereichen durch'
			},
			{
				icon: 'CalendarCheck',
				title: 'Terminierung',
				text: 'Als Teil Ihres Vertriebsteams übernehmen wir die Terminierung des Außendiensts'
			}
		]
	}
] as const satisfies Leistungsblock[];

export const innovationIntro =
	'Wir liefern nicht nur individuelle Reportings, sondern stellen Ihnen auf Wunsch jederzeit alle wichtigen KPIs live zur Verfügung. Damit sind Sie in der Lage, sich in Echtzeit über den aktuellen Projektstand zu informieren. Modernste Technik sorgt für optimalen Kundenservice: Gemeinsam mit unseren Partnern setzen wir auf Künstliche Intelligenz und automatisierte Dokumentenerkennung – für mehr Effizienz, höchste Funktionalität und ganz neue Services.';

export const innovation = [
	{
		icon: 'Activity',
		title: 'LiveChart',
		text: 'Wir stellen Ihnen über einen Internet-Zugang die Livedaten Ihres Projekts aus unserer Telefonanlage zur Verfügung. Sie können mit diesem Tool sogar eigene Forecasts mit frei definierbaren Annahmen erstellen und exportieren'
	},
	{
		icon: 'FileAudio',
		title: 'WAV-Files',
		text: 'In Projekten, in denen eine Aufzeichnung (mit Einwilligung des Anrufers) erfolgt, stellen wir Ihnen auf Wunsch die Files über eine gesicherte Verbindung zur Verfügung. Außerdem bieten wir umfangreiche Tools zur Analyse'
	},
	{
		icon: 'Database',
		title: 'Datenbanken',
		text: 'Wir sind in der Lage, Datenbanken nach Ihren Vorgaben zu entwickeln, auf externe Datenbanken zuzugreifen oder, wenn gewünscht, entsprechende Schnittstellen zu bedienen. Liegen die Datenbanken auf unseren Systemen, erhalten Sie vollständigen Zugriff'
	}
] as const satisfies Service[];

export const leitbild = [
	{
		icon: 'HeartHandshake',
		title: 'Kundenorientierung',
		text: 'Für unsere Kunden sehen wir uns als Lösungsanbieter und Partner auf Augenhöhe. Unsere tägliche Arbeit ist ausgerichtet auf den Nutzen unserer Kunden. Wir führen mit ihnen einen offenen Dialog, halten unsere Versprechen und lösen Probleme schnell und individuell.'
	},
	{
		icon: 'ShieldCheck',
		title: 'Verlässlichkeit',
		text: 'Wir wollen nicht zu den größten, aber zu den besten CRM-Dienstleistern und -Agenturen gehören. Mit unserem betriebswirtschaftlichen, erfolgsorientierten Handeln wachsen wir aus eigener Kraft. Wir sind unseren Kunden ein selbstbewusster, starker und verlässlicher Partner.'
	},
	{
		icon: 'Lightbulb',
		title: 'Innovation',
		text: 'Als Innovationsschmiede und Lösungsanbieter für CRM-Fragen und -Aufgaben nutzen wir neueste Technologien. Dabei verstehen wir Ideen sowie die Wünsche und Kritik unserer Kunden als treibende Kraft.'
	},
	{
		icon: 'Scale',
		title: 'Verantwortung',
		text: 'Wir übernehmen Verantwortung gegenüber unseren Mitarbeitern, Kunden und Partnern. Wir orientieren uns an klar definierten Unternehmenszielen. Unsere Geschäftsprozesse sind transparent und für jeden verständlich. Wir handeln nach allen Gesetzen und Vorschriften, die maßgeblich für unsere Branche sind.'
	},
	{
		icon: 'Users',
		title: 'Zusammenarbeit',
		text: 'Geschäftsbeziehungen mit unseren Kunden und Partnern wollen wir dauerhaft und fruchtbar gestalten. Das Miteinander der Menschen nach innen und außen bei COTAL wird geprägt durch Wertschätzung, Respekt, Fairness, Vertrauen und Zuverlässigkeit.'
	},
	{
		icon: 'Star',
		title: 'Mitarbeiter',
		text: 'Unsere Mitarbeiter sind ein entscheidender Erfolgsfaktor für unser Unternehmen. Ihre Motivation und Freude an der Arbeit liegen uns am Herzen. Die Leistungsbereitschaft und das „Wir-Gefühl“ innerhalb unseres Teams bringen uns jeden Tag einen Schritt weiter.'
	}
] as const satisfies Service[];

export const kundenzitate = [
	{
		title: 'Ein gelungener Markteintritt – Dank COTAL',
		quote:
			'Die Totalpost Services GmbH vermarktet ein weitgefächertes Lösungsportfolio für Poststellen Equipment und Service. Wir haben in COTAL einen Partner gefunden, der uns bei unserem Markteintritt in Deutschland hervorragend unterstützt hat. Das COTAL Team präsentierte Totalpost kompetent und unser Anliegen in professionellen Telefongesprächen mit Endkunden und vereinbarte von Beginn an qualifizierte Termine für unseren Vertriebsaußendienst. Neben dem Versenden von Unterlagen übernahmen sie im Rahmen von Inbound auch unsere Telefonzentrale und stellten somit eine lückenlose Erreichbarkeit durch unsere heutigen Kunden sicher. Wir bedanken uns bei COTAL und werden auch in Zukunft weitere Marketing-Maßnahmen mit COTAL umsetzen.',
		name: 'Raphael Vonier',
		role: 'General Manager, Totalpost Services GmbH'
	},
	{
		title: 'Überzeugende Inbound-Kundenbetreuung',
		quote:
			'Als Dienstleister in der KFZ-Branche sind wir auf einen starken und kompetenten Partner angewiesen, der unsere hohen Ansprüche und qualitativen Erwartungen gegenüber unseren Kunden im Namen von KS AUTOGLAS erfüllen kann. Wir von KS AUTOGLAS freuen uns, diesen Partner in COTAL gefunden zu haben. Durch die schnelle und kompetente Umsetzung unserer Anforderungen können unsere Kunden nicht erkennen, ob das Gespräch durch COTAL oder direkt durch die KS AUTOGLAS Zentrale geführt wird. Dies sehen wir als eine der besten Voraussetzungen für eine vertrauensvolle und langfristige Zusammenarbeit – vielen Dank COTAL!',
		name: 'Patrick Bleckwen',
		role: 'Leiter Technik- und Verwaltungszentrum, KS Autoglas'
	},
	{
		title: 'Telefon-Kampagnen für Publikums- und Fachmessen',
		quote:
			'Die Messe Westfalenhallen Dortmund GmbH lässt potenzielle Aussteller telefonisch kontaktieren, um sie über die nächste Messe zu informieren. Dienstleister im Unternehmensverbund Westfalenhallen ist dazu die Abteilung Service Vertrieb. Die COTAL GmbH hat Service Vertrieb bei der Telefon-Kampagne für mehrere Publikums- und Fachmessen unterstützt. Der Auftraggeber schätzte dabei vor allem die zügige Abwicklung und die regelmäßige Kommunikation mit dem Messeteam während der Telefonie. In der Messe Westfalenhallen Dortmund finden pro Jahr rund 35 Messen mit 8700 Ausstellern und fast 700.000 Besuchern statt.',
		name: 'Dr. Andreas Weber',
		role: 'Leiter Marketing, Westfalenhallen Dortmund GmbH'
	}
];
