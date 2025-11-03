

// enumeradores 
const enHabilitado = { "HABILITADO": true, "DESHABILITADO": false };
const FECHAMENOR = '1/1/1900';
const FECHAMAYOR = fechaddmm(new Date(2100, 0, 1));
const AJAXHD = { 'Accept': 'application/json', 'Content-Type': 'application/json' };

const newLine = '%0D%0A'; // salto de linea/nueva linea
var H = new Date();


window.Global = {
    nRegGlb: 0,
    turnoDescanso: '100',
	PageSizeServicios: 0,   // nº lineas por página en lista de servicios --
	ordenModelos: 2,        // 2->Turno2, 4->Origen, 6->Destino, 7->salida, 10->Tipo    
	idAutocomplete: 0,	
	Hoy: new Date(),
	fechaActual: fechaddmm(new Date()),
	GLlamadora: 0, //conserva referencia a celda llamadora --   
    idFila:0, //  indice de fila
	GUserInfo: {}, // objeto

    // parámetros de seleccion de Servicios, misma estructura que FiltroListaServicios de ListaServicios.cs  
	// OJO se copia antes del obj. FiltroListaServiciosDiscre,  
    FiltroListaServicios: {	
		nPagina: 0,
		pageSize: 0,
        Orden: 'Srv.Localizador Desc',
		AnularFiltros: false,
	    ValidCheck: 2, // 0->False, 1->true, > 1 Todos
		// semana actual
		fDesde: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (1 - H.getDay()))),
        fHasta: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (7 - H.getDay()))),
		Sociedad: 0,
        Delegacion: 0, 
		
		Conductor:0,
		idBus: 0,                            
		Usuario: 0,
		Proveedor: 0,
		Ruta: 0,
		idServicio: 0,
		Localizador: 0,		
		lisTipoLocalizador: [],
		lisEstadoLocalizador: [],
		lisTipoServicio: [],
		lisRutas: [],
		lisTurnos: [],
		Cliente: 0,
        idRestaurante: 0,
        Factura: 0,
		lisExcluirClien: [],
		Base: 0,		
		DesdeFechaFactura: FECHAMENOR,		
		HastaFechaFactura: '01/01/2100',	    
		DesdeFechaSalidaLocaliza: '01/01/1900',	    
        HastaFechaSalidaLocaliza: '01/01/2100',
        paquete: '0',
        expediente: '0',

        Origen: 0,
        Destino: 0,

	},

    FiltroListaServiciosDiscre: {
		nPagina: 0,
		pageSize: 0,
		//Orden: 20,  // 1-10 idServicio,2-20 Localizador, 3-30 Salida, 4- Origen, 5-Destino , 6-60 NombreCliente, , 7-NombreUsuario
		Orden: 'Srv.Localizador Desc',
		ValidCheck: 2, // 0->False, 1->true, > 1 Todos
		// semana actual
		fDesde: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (1 - H.getDay()))),
		fHasta: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (7 - H.getDay()))),
		Sociedad: 0,
		Delegacion: 0,
		Origen: 0,
		Destino: 0,
		Conductor: 0,
		idBus: 0,                
		Usuario: 0,
		Proveedor: 0,
		Ruta: 0,
		idServicio: 0,
		Localizador: 0,				
		lisTipoLocalizador: [], 
		lisEstadoLocalizador: [],
		lisTipoServicio: [],
		lisRutas: [],
		lisTurnos: [],
		Cliente: 0,
        idRestaurante: 0,
        Factura: 0,
		lisExcluirClien: [],
		Base: 0,
		DesdeFechaFactura: FECHAMENOR,
		HastaFechaFactura: '01/01/2100',	    
		DesdeFechaSalidaLocaliza: '01/01/1900',
        HastaFechaSalidaLocaliza: '01/01/2100',
        Paquete: '0',
        expediente: '0'
	},

    FiltroListaServiciosRegular: {
		nPagina: 0,
		pageSize: 0,		
		Orden: 'Srv.Localizador Desc',
		ValidCheck: 2,
		fDesde: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (1 - H.getDay()))),
		fHasta: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (7 - H.getDay()))),
		Sociedad: 0,
		Delegacion: 0,
		Origen: 0,
		Destino: 0,
		Conductor: 0,
		idBus: 0,                
		Usuario: 0,
		Proveedor: 0,
		Ruta: 0,
		idServicio: 0,
		Localizador: 0,		
		lisTipoLocalizador: [],
		lisEstadoLocalizador: [],
		lisTipoServicio: [45, 7], // 45 -REGULARES-VAC-237, 7-FIJOS 
		lisRutas: [],
		lisTurnos: [],
		Cliente: 0,
		idRestaurante: 0,
		lisExcluirClien: [],
		Base: 0,		
		DesdeFechaFactura: FECHAMENOR,
		HastaFechaFactura: '01/01/2100',	    
		DesdeFechaSalidaLocaliza: '01/01/1900',
        HastaFechaSalidaLocaliza: '01/01/2100',
        Paquete: '0',
        expediente: '0'
	},


	//  parámetros de seleccion de Localizadores,
	selListaLocaliza: {
		nPagina: 0,
		pageSize: 0,
		Orden: 10,  //1-10-Localizador, 2-20-fechaSalida, 3-30-Cliente, 4-40 Origen, 5-50 Destino, 6-60-Nº de lineas, 7-EstadoLocalizador, 8-NTipoLocalizador, 9-90-Sucursal,101 usua        		
		AnularFiltros: false,
	    Sociedad: 0, 
		Delegacion: 0,
        // Desde Mes Actual, hasta fin fechas
		fDesde: fechaddmm(primerDiaMes(new Date())),
		//fHasta: fechaddmm(ultimoDiaMes(new Date())),
        fHasta: FECHAMAYOR,
		Localizador: 0,		
		Sucursal: '',
		Expediente: '',
		NombreCliente: '', // Ahora se usa cliente--
		EstadoLocalizador: 0,				
		Origen: '',
		Destino:'',
		Usuario: 0,
		lisTipoLocalizador: [],// vacio todos	
		lisEstadoLocalizador: [],
		lisRutas: [],
		Cliente: 0,
		idOrigen: 0,
		idDestino: 0,				
	},

	
	paramSelPlan : {
	    Sociedad: 0,
	    Delegacion: $('#selDelegacionPlan').val(),
		// semana actual
		fDesde: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (1 - H.getDay()))),
		fHasta: fechaddmm(new Date(H.getFullYear(), H.getMonth(), H.getDate() + (7 - H.getDay()))),                
		lisTipoServicio: [], 
		ConServicios: 1 // (0->todos,  Otro-> solo con servicios)
	},

	paramSelAutocar: {
	    Sociedad: 0,
        orden:'idAutocar DESC',
	    Delegacion: 0,
	    Anulado: 2,
	    txFiltro: '',
	    VencimientosDiasAviso: 30,
	    VencimientosKmsAviso: 0,
    },
    paramSelConductor: {
        Delegacion: 0,
        Anulado: 2,
        txFiltro:'',
        VencimientosDiasAviso: 30,
        VencimientosKmsAviso: 0,
    },
	rLog: {	    
	    Fecha: '',
	    Tabla: '',
	    idRegistro: '',
	    Descripcion: '' ,	    
	    idUsuario: 0,
	    ip: '',
	},
    ParametrosGenerales: {
        CobroKm: 0,
	    CobroMenu: 0,
	    CobroPicnic: 0,
	    DiasAvisoVencimiento:30,
	    KmsAvisoVencimiento:5000,
	    GenerarCostes: 0
	},

	regModeloAct:[],  //conserva  registro actual del modelo --
	jsTipoModelos:[],
    jsResumenTurnosModelos: [], 
    //Eliminados  10/2/23
        //jsAutocares: [],
        //jsConductores:[],
        //jsTerceros: [],


	jsDelegaciones: [],
	jsTiposServicios: [],
	jsEstadosServicios: [],
	jsTurnos:[],
	jsTrayectos: [],
	jsTiposCoste: [],
	jsRutas:[],
    jsAtutocPob: [], // lista para autocompletar poblaciones;
    jsAutocares: [],
	observaTitulo:"Estimado Colaborador: Adjunto enviamos detalle de servicios de transporte que deben de prestar en las fechas y trayectos que a continuación indicamos segun las condiciones acordadas con usted."+
        " Rogamos acuse de recibo del mismo. ",
    observaTelefonos24H: "Telefonos 24 HORAS\n 647 600 725 ",

    observaCabecera: "Todos los Autobuses Han de llevar la Cartelería Correspondiente para Cada Servicio",

	observaCabecera_OBS:"Le Recordamos la Obligación de que los autobuses utilizados tengan una antigüedad inferior a 5 años y "+
        "lleven las placas laterales de Mundo Senior de nuevo diseño. Todos los autobuses han de tener 55 plazas de capacidad.",
    observaDetalles: "Presentacion 45 Minutos antes. Precio IVA incluido, dietas y autopistas.",
    observaRestaurantes: "En las reservas de almuerzos en ruta, se pagarán los pasajeros que firme la guía y que asistan al restaurante",
};


