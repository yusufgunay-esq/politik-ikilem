/* Spanish pack. CC BY-SA 4.0 (see LICENSE-TEXTS). */
(function (root) {
  var L = {
    ui: {
      title: 'Dilema Político: ¿Cuánto pesa tu principio?',
      brand: 'Dilema Político',
      method: 'Método',
      hero: '¿Cuánto <em>pesa</em> tu principio?',
      sub: 'Pon tu decisión en la balanza. Los costes se irán apilando en contra.',
      pick: '¿Cuál?',
      friend: 'Alguien ya se ha pesado. Pésate tú y compara.',
      of: '{n} / {total}',
      still: '¿Aún la sostienes?',
      keep: 'La sostengo',
      change: 'La suelto',
      choice: 'Tu decisión',
      turned: 'Soltaste',
      held: 'Aguantaste',
      switchedAt: 'La soltaste en el coste {n}',
      neverSwitched: 'No la soltaste',
      undo: 'Deshacer',
      restart: 'De nuevo',
      restartConfirm: '¿Borrar tus respuestas?',
      soundOn: 'Con sonido',
      soundOff: 'Sin sonido',
      stageLabel: 'Una balanza: tu decisión en un plato, los costes en el otro.',
      stageHint: 'Arrastra para girar, toca las pesas',
      resultsKicker: 'Tu pesada',
      headline: 'En <em>{n}</em> de 6 principios estuviste en el mismo plato en ambos casos.',
      headlineAll: 'En <em>los 6</em> principios estuviste en el mismo plato en ambos casos.',
      headlineNone: 'En <em>ningún</em> principio te quedaste en el mismo plato.',
      bendsTitle: '¿Qué te hace soltar?',
      bends: { sayi: 'Las cifras', yuz: 'Una cara', sen: 'Lo tuyo' },
      weakest: {
        sayi: 'Soltaste sobre todo cuando crecieron las <em>cifras</em>.',
        yuz: 'Soltaste sobre todo al ver <em>una cara</em>.',
        sen: 'Soltaste sobre todo cuando te tocó <em>a ti</em>.',
        mixed: 'Ningún tipo de coste te <em>mueve</em> por sí solo.',
        none: 'Ningún coste logró que <em>soltaras</em>.'
      },
      bendsNote: 'Cuántas veces apareció cada tipo y en cuántas soltaste. Son cifras pequeñas: una pista, no un diagnóstico.',
      firmest: 'Tu principio más pesado',
      softest: 'Tu principio más ligero',
      never: 'Decisiones que no soltaste',
      chartTitle: 'Casos gemelos',
      chartHint: 'Cada fila es un principio, cada punto un caso. Cuanto más cerca del borde, más peso aguantaste.',
      legend1: 'primer caso',
      legend2: 'caso gemelo',
      legendFriend: 'la otra persona',
      flipTag: 'cambió de plato',
      doubleTag: 'dos pesos',
      askTitle: 'Pregúntate',
      askFlip: 'En “{x}” elegiste {px}; en su gemelo “{y}”, {py}. ¿La diferencia está en el principio o en quién gana?',
      askDouble: 'En “{x}” y “{y}” elegiste el mismo lado, pero soltaste uno mucho antes. ¿De verdad pesaba más su coste?',
      askClean: 'No cambiaste de plato. ¿Sería igual si tú eligieras quiénes son las personas de cada caso?',
      counterTitle: 'La objeción más fuerte',
      paraphrase: 'paráfrasis, no cita',
      share: 'Compartir resultado',
      copied: 'Enlace copiado.',
      copyFail: 'No se pudo copiar. Copia el enlace a mano:',
      shareText: 'He pesado mis principios. ¿Cuánto pesan los tuyos?',
      shareNote: 'El enlace lleva tus respuestas. Envíalo solo a quien confíes.',
      download: 'Descargar mis datos (JSON)',
      source: 'Código fuente',
      privacy: 'Tus respuestas no salen de este dispositivo.',
      skip: 'Saltar al contenido'
    },
    kinds: { sayi: 'Cifras', yuz: 'Cara', sen: 'Tú' },
    axes: {
      usul: { name: '¿Norma o resultado?', a: 'Norma', b: 'Resultado' },
      mahremiyet: { name: '¿Privacidad o seguridad?', a: 'Privacidad', b: 'Seguridad' },
      ifade: { name: '¿Tolerancia o tranquilidad?', a: 'Tolerancia', b: 'Tranquilidad' },
      yerel: { name: '¿Decisión local o norma común?', a: 'Decisión local', b: 'Norma común' },
      piyasa: { name: '¿Protección o libre mercado?', a: 'Protección', b: 'Libre mercado' },
      dunya: { name: '¿Derecho internacional o voluntad nacional?', a: 'Derecho internacional', b: 'Voluntad nacional' }
    },
    cases: {
      sel: {
        title: 'Noche de inundación',
        story: 'Diriges la alcaldía. El dique que protege el pueblo se ha agrietado y en dos días llega un diluvio. Un canal de desagüe debe cruzar las tierras de dos agricultores; la vía legal tarda tres semanas.',
        a: 'Esperar el proceso legal y resistir con sacos de arena.',
        b: 'Meter las excavadoras en los campos esta noche.',
        la: {
          sayi: 'Nuevo estudio: si el dique rebosa, dos mil casas y una escuela primaria quedan bajo el agua.',
          yuz: 'Doña Carmen, de 84 años, no puede levantarse de la cama y vive en la primera calle que alcanzará el agua. Te llama: “¿Podrán sacarme?”',
          sen: 'Llega el mapa de inundación: la casa de tu madre está dentro de la línea.'
        },
        lb: {
          sayi: 'Juristas advierten: si esto sienta precedente, cualquier alcaldía podrá expropiar diciendo “emergencia”.',
          yuz: 'El abuelo de don Julián plantó los olivos de ese campo. Él se ha sentado delante de la excavadora y no se mueve.',
          sen: 'Tu abogada es clara: si lo haces, perderás el cargo y te juzgarán personalmente.'
        }
      },
      delil: {
        title: 'Registro sin orden',
        story: 'Eres juez. Tienes delante a quien estafó los ahorros de miles de pensionistas. La única prueba que puede condenar se halló en un registro policial sin orden judicial.',
        a: 'Excluir la prueba ilícita y dejar en libertad.',
        b: 'Admitir la prueba y condenar.',
        la: {
          sayi: 'Ya hay más de cuatro mil víctimas. En libertad, sacará todo el dinero del país.',
          yuz: 'Elena, maestra jubilada, se levanta en la sala: “Era el dinero del colegio de mi nieto. He vendido mi casa.”',
          sen: 'El nombre de tu padre está en la lista de víctimas. Todos sus ahorros los tiene esa persona.'
        },
        lb: {
          sayi: 'Tu fallo sentará precedente: cada año podrán derribarse miles de puertas sin orden.',
          yuz: 'La misma unidad entró el mes pasado en la casa equivocada. A don Ramón, de 60 años, le rompieron un brazo al reducirlo.',
          sen: 'En el primer caso que usa tu precedente, la casa registrada sin orden es la de alguien de tu familia.'
        }
      },
      salgin: {
        title: 'Rastreo en la epidemia',
        story: 'Diriges el ministerio de salud. Una enfermedad mortal se extiende. Obligar a conectar la ubicación de todos los teléfonos a un sistema central revelaría los contagios en horas.',
        a: 'Sin rastreo obligatorio; seguir con la aplicación voluntaria.',
        b: 'Imponer el rastreo de ubicación a todo el mundo.',
        la: {
          sayi: 'Según los modelos, el rastreo obligatorio evitaría tres mil muertes.',
          yuz: 'Nadia, enfermera de 26 años, se contagió de un contacto que nadie pudo rastrear. Ahora está en la misma UCI donde trabaja.',
          sen: 'El virus ha entrado en tu casa: tu madre ingresa de urgencia sin poder respirar.'
        },
        lb: {
          sayi: 'La ley no fija fecha de borrado: dónde han estado ochenta millones de personas queda archivado sin límite.',
          yuz: 'Laura huyó de una pareja violenta. Un funcionario con acceso al sistema le pasó su nueva dirección a esa pareja.',
          sen: 'Los registros se filtran: todo lugar donde has estado en tres meses está en internet.'
        }
      },
      hesap: {
        title: 'Cuentas bancarias abiertas',
        story: 'Diriges el ministerio de hacienda. La evasión fiscal abre un enorme agujero en el presupuesto. Un sistema con acceso en directo a todas las cuentas atraparía casi toda.',
        a: 'Sin acceso general; las cuentas solo con orden judicial.',
        b: 'Abrir todas las cuentas a vigilancia en directo.',
        la: {
          sayi: 'Con lo que se evade cada año se construirían trescientas escuelas.',
          yuz: 'El señor Ortega tiene cáncer. Por el déficit ya no le cubren su medicina. Salió de la farmacia con las manos vacías.',
          sen: 'El agujero se tapará subiendo el impuesto que se descuenta de los sueldos. El tuyo también.'
        },
        lb: {
          sayi: 'Treinta mil funcionarios podrán ver los gastos de todo el mundo, casi sin control.',
          yuz: 'Clara no había contado a nadie su tratamiento psiquiátrico. Sus pagos se filtraron a la prensa. Perdió su trabajo.',
          sen: 'Una filtración publica todo lo que has gastado en el último año.'
        }
      },
      bulusma: {
        title: 'Encuentro religioso en la plaza',
        story: 'Diriges la alcaldía. En un barrio conocido por su estilo de vida laico, una comunidad religiosa conservadora quiere celebrar cada semana un gran encuentro en la plaza. La mayoría del vecindario se opone.',
        a: 'Permitirlo; la plaza es de todos.',
        b: 'Denegarlo; la tranquilidad del barrio es lo primero.',
        la: {
          sayi: 'El 80 por ciento del vecindario ha firmado en contra; treinta comercios han perdido la mitad de su clientela.',
          yuz: 'Doña Rosa, enferma del corazón, vive frente a la plaza. Cada semana el ruido la pone mala.',
          sen: 'El encuentro se traslada a tu calle y desde el estrado condenan tu forma de vida como “inmoral”.'
        },
        lb: {
          sayi: 'Tu decisión sienta precedente: cientos de actos en todo el país se prohíben con el mismo argumento.',
          yuz: 'Don Enrique vive solo y esperaba toda la semana este encuentro. Ya no sale de casa.',
          sen: 'Con el mismo argumento han cancelado también el festival que nunca te pierdes.'
        }
      },
      senlik: {
        title: 'Festival juvenil en la plaza',
        story: 'Diriges la alcaldía. En un pueblo conservador, un grupo joven conocido por su ropa y su forma de vida poco comunes quiere celebrar cada semana un festival en la plaza. La mayoría del pueblo se opone.',
        a: 'Permitirlo; la plaza es de todos.',
        b: 'Denegarlo; la tranquilidad del pueblo es lo primero.',
        la: {
          sayi: 'El 80 por ciento del pueblo ha firmado en contra; treinta comercios han perdido la mitad de su clientela.',
          yuz: 'Doña Rosa, enferma del corazón, vive frente a la plaza. Cada semana el ruido la pone mala.',
          sen: 'El festival se traslada a tu calle y desde el escenario se burlan de tu forma de vida como “atrasada”.'
        },
        lb: {
          sayi: 'Tu decisión sienta precedente: cientos de actos en todo el país se prohíben con el mismo argumento.',
          yuz: 'Samuel, de 19 años, no tiene otras amistades y esperaba toda la semana este festival. Ya no sale de casa.',
          sen: 'Con el mismo argumento han cancelado también el festival que nunca te pierdes.'
        }
      },
      il: {
        title: 'Currículo de una provincia conservadora',
        story: 'Diriges el ministerio de educación. Una provincia conservadora quiere su propio currículo: menos temas de biología, más religión y tradición. El currículo nacional no lo permite.',
        a: 'Que la provincia decida su propio programa.',
        b: 'Aplicar el currículo nacional en todas partes.',
        la: {
          sayi: 'La media de la provincia en los exámenes nacionales ha caído un 20 por ciento.',
          yuz: 'Maya, de 16 años, quiere estudiar medicina. Dice que parte del examen nunca se dio en su instituto.',
          sen: 'Te destinan a esta provincia: tu propio hijo estudiará este programa.'
        },
        lb: {
          sayi: 'En un referéndum, el 75 por ciento de la provincia apoyó el programa local.',
          yuz: 'A Daniel, director de instituto, lo han inhabilitado por impartir el programa local.',
          sen: 'Cambia el gobierno: con el mismo poder central, un currículo que nunca quisiste está en el aula de tu hijo.'
        }
      },
      sehir: {
        title: 'Currículo de una ciudad progresista',
        story: 'Diriges el ministerio de educación. Una gran ciudad progresista quiere su propio currículo: educación sexual y clases sobre el clima, menos historia nacional. El currículo nacional no lo permite.',
        a: 'Que la ciudad decida su propio programa.',
        b: 'Aplicar el currículo nacional en todas partes.',
        la: {
          sayi: 'La media de la ciudad en los exámenes nacionales ha caído un 20 por ciento.',
          yuz: 'Maya, de 16 años, quiere enseñar historia. Dice que parte del examen nunca se dio en su instituto.',
          sen: 'Te destinan a esta ciudad: tu propio hijo estudiará este programa.'
        },
        lb: {
          sayi: 'En un referéndum, el 75 por ciento de la ciudad apoyó el programa local.',
          yuz: 'A Daniel, director de instituto, lo han inhabilitado por impartir el programa local.',
          sen: 'Cambia el gobierno: con el mismo poder central, un currículo que nunca quisiste está en el aula de tu hijo.'
        }
      },
      kira: {
        title: 'Tope al alquiler',
        story: 'Diriges la alcaldía de una gran ciudad. El alquiler supera la mitad del sueldo medio. Puedes imponer un tope estricto; economistas dicen que frenará la vivienda nueva.',
        a: 'Poner tope al alquiler.',
        b: 'Sin tope; facilitar la construcción.',
        la: {
          sayi: 'Las solicitudes de obra han caído a la mitad: en cinco años faltarán cuarenta mil viviendas.',
          yuz: 'Doña Mercedes, jubilada, vive del alquiler de un solo piso. Ya no puede pagar sus medicinas.',
          sen: 'Tienes que mudarte y en toda la ciudad no hay un piso que puedas alquilar.'
        },
        lb: {
          sayi: 'Los desahucios se han triplicado: doce mil familias perdieron su casa en un año.',
          yuz: 'Javier es maestro y pasa cuatro horas al día en el transporte. La semana pasada dimitió.',
          sen: 'Tu propio alquiler se ha duplicado este mes.'
        }
      },
      taksi: {
        title: 'Taxistas y la aplicación',
        story: 'Diriges la alcaldía de una gran ciudad. Quiere entrar una aplicación de transporte. Los viajes serían un 30 por ciento más baratos; miles de taxistas endeudados por su licencia perderían casi todo su ingreso.',
        a: 'Limitar a la empresa y proteger a los taxistas.',
        b: 'Dejar operar libremente a la empresa.',
        la: {
          sayi: 'Con pocos taxis y caros, cientos de miles llegan tarde al trabajo cada día.',
          yuz: 'Pilar usa silla de ruedas. Una noche no encontró cómo llegar al hospital.',
          sen: 'Es medianoche, tu hijo tiene fiebre y llevas una hora buscando transporte.'
        },
        lb: {
          sayi: 'Seis mil taxistas no pueden pagar el préstamo de su licencia.',
          yuz: 'Toño, de 58 años, hipotecó su casa para comprar la licencia. Ahora tiene el embargo en la puerta.',
          sen: 'Todos los ahorros de tu familia estaban en la licencia de taxi de tu padre. Ya no vale nada.'
        }
      },
      baraj: {
        title: 'La presa detenida',
        story: 'Presides el gobierno. Un tribunal internacional ordena parar una gran presa porque corta el agua de un país vecino. Habría dado electricidad barata a millones de hogares.',
        a: 'Acatar y detener la presa.',
        b: 'No reconocer el fallo y seguir construyendo.',
        la: {
          sayi: 'Quince mil personas perderán su empleo y la factura eléctrica subirá un 25 por ciento.',
          yuz: 'Marcos, padre de tres, trabaja en la obra y te mira a la cara: “No tengo otro trabajo.”',
          sen: 'Las encuestas son claras: esta decisión te costará el cargo.'
        },
        lb: {
          sayi: 'El coste de la deuda se ha disparado y la inversión que llega ha caído a la mitad.',
          yuz: 'Al otro lado de la frontera, el campo de Amina se ha secado. Ya no puede alimentar a sus hijos.',
          sen: 'Empiezan las sanciones: cancelan el visado de tu hija, que estudia fuera.'
        }
      },
      gida: {
        title: 'La ley sanitaria impugnada',
        story: 'Presides el gobierno. Un tribunal de arbitraje internacional decide que tu estricta ley alimentaria, hecha para proteger a la infancia, es injusta con empresas extranjeras y debe derogarse.',
        a: 'Acatar y derogar la ley.',
        b: 'No reconocer el fallo y aplicar la ley.',
        la: {
          sayi: 'El personal experto prevé doscientos mil niños obesos más en diez años.',
          yuz: 'A Leo, de 8 años, le han diagnosticado diabetes. Su madre dice: “Ustedes derogaron la ley.”',
          sen: 'Uno de los niños que protegía esa ley es el tuyo.'
        },
        lb: {
          sayi: 'El coste de la deuda se ha disparado y la inversión que llega ha caído a la mitad.',
          yuz: 'Juana iba a entrar en una fábrica ahora cancelada: perdió su primer empleo en dos años antes de empezar.',
          sen: 'Empiezan las sanciones: cancelan el visado de tu hija, que estudia fuera.'
        }
      }
    },
    counter: {
      usul: {
        a: { who: 'John Locke, Segundo tratado sobre el gobierno civil, cap. 14', text: 'Ninguna ley prevé todos los casos. Una norma que impide derribar una casa para frenar un incendio daña a quienes dice proteger.' },
        b: { who: 'F. A. Hayek, Camino de servidumbre, cap. 6', text: 'Una norma rota por un buen resultado deja de ser previsible. La próxima vez otra persona decidirá cuál es el buen resultado.' }
      },
      mahremiyet: {
        a: { who: 'Thomas Hobbes, Leviatán, cap. 13', text: 'Sin seguridad no hay vida en la que disfrutar la libertad. ¿A quién sirve una privacidad que no se puede defender?' },
        b: { who: 'Michel Foucault, Vigilar y castigar', text: 'Quien sabe que puede ser observado se contiene solo. La vigilancia actúa incluso el día en que nadie la usa.' }
      },
      ifade: {
        a: { who: 'Karl Popper, La sociedad abierta y sus enemigos, cap. 7', text: 'La tolerancia sin límites también abre espacio a quienes quieren acabar con ella, y termina por destruirse.' },
        b: { who: 'John Stuart Mill, Sobre la libertad, cap. 2', text: 'Si callas una voz incómoda, pierdes la verdad si tiene razón, o la ocasión de probar la tuya si no la tiene.' }
      },
      yerel: {
        a: { who: 'James Madison, El Federalista n.º 10', text: 'En comunidades pequeñas la mayoría se une con más facilidad y aplasta con más facilidad a la minoría.' },
        b: { who: 'A. de Tocqueville, La democracia en América', text: 'La libertad se aprende decidiendo lo local. Cuando el centro lo decide todo, la ciudadanía queda de público.' }
      },
      piyasa: {
        a: { who: 'F. A. Hayek, “El uso del conocimiento en la sociedad” (1945)', text: 'El precio transporta un saber que ninguna autoridad puede reunir. Si lo reprimes, la escasez no desaparece: solo se vuelve invisible.' },
        b: { who: 'Karl Polanyi, La gran transformación', text: 'Un mercado dejado a sí mismo desgasta el tejido social que lo sostiene, hasta que la gente exige protección.' }
      },
      dunya: {
        a: { who: 'Dani Rodrik, La paradoja de la globalización', text: 'No caben a la vez, completos, la integración global profunda, la soberanía y la democracia. Cada tribunal lejano reduce la voz del votante.' },
        b: { who: 'Immanuel Kant, Sobre la paz perpetua', text: 'Si cada Estado juzga su propia causa, entre ellos no hay derecho, solo fuerza.' }
      }
    }
  };
  if (typeof module === 'object' && module.exports) module.exports = L;
  else (root.DILLER = root.DILLER || {}).es = L;
})(this);
