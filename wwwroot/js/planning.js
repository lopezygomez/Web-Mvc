



const colsFormatgrProv = [
    { idCol: "id", lon: 40, textoCab: "id" },
    { idCol: "nombreProveedor", lon: 150, textoCab: "Proveedor" },
    { idCol: "cuenta", lon: 30, textoCab: "Ser." }
];

const colsFormatgrProp = [
    { idCol: "id", lon: 30, textoCab: "id" },
    { idCol: "matricula", lon: 100, textoCab: "Matricula" },
    { idCol: "cuenta", lon: 30, textoCab: "Lin." }
];

const colsFormatgrConductores = [
    { idCol: "id", lon: 30, textoCab: "id" },
    { idCol: "nombreConductor", lon: 160, textoCab: "Conductor" },
    { idCol: "cuenta", lon: 30, textoCab: "Lin." }
];




const eventPlanning = function () {
    //ref: $('#menuPlanning').on('click', (e) => shPlanning());
    $('#menuPlanning').on('click', (e) => {
        $('#frmPlanning').show();
        updatePlanning();
    }); 

    // elmina opción '* TODOS', la primera, de algunos select/combos--       
    $('#cmbAnoPlanning').find('option:first').remove();

    const anoActual = new Date().getFullYear(); 
    const mesActual = new Date().getMonth() + 1;
    $('#cmbAnoPlanning').val(anoActual); 
    $('#cmbMesPlanning').val(mesActual); 

    // elmina opción '* TODOS', la primera, de algunos select/combos    
    $('#cmbMesPlanning').find('option:first').remove();

    $('#btActPlanning, #btActPlanning2, #btActPlanning3, #btActPlanning4, #btActPlanning5, #btActPlanning6').on('click', (e) => updatePlanning());
    $('#cmbMesPlanning, #cmbAnoPlanning,  #cmbUserPlanning, #cmbBusPlanning, #ConductorPlanning').on('change', (e) => updatePlanning());

    // añade opción de todos los usuarios y autocares al inicio del select
    $('<option value="0" >** TODOS **</option>').insertBefore($("#cmbUserPlanning").find('option:first'));
    //$('#cmbUserPlanning').val(Global.GUserInfo[0].idUsuario);  //ref; usuario actual
    $('#cmbUserPlanning').val(0); // todos

    $('<option value="0" >** TODOS **</option>').insertBefore($("#cmbBusPlanning").find('option:first'));
    $('#cmbBusPlanning').val(0); // todos

    $('<option value="0" >** TODOS **</option>').insertBefore($("#ConductorPlanning").find('option:first'));
    $('#ConductorPlanning').val(0); // todos
    
    // Tipos localizador. Genera html con lista de check de tipos    
    const htmCkTipos = genHtmCkTiposServicios(Global.jsTiposServicios, [1, 4, 5, 55], 0);
    $('#selTiposLocalizaPlan').html(htmCkTipos);
    $('#btMarkAllTiposPlan').on('click', (e) => checkAll($('#selTiposLocalizaPlan li input'), true));
    $('#btUnMarkAllTiposPlan').on('click', (e) => checkAll($('#selTiposLocalizaPlan li input'), false));
    $('#btMarkAllTiposPlan').trigger('click'); // marca todos los tipos al inicio

    // Estados localizador.  Genera html con lista de check de estados
    const htmCkEstados = genHtmCkEstadosServicios(Global.jsEstadosServicios, [], 0);
    $('#selEstadosLocalizaPlan').html(htmCkEstados);
    $('#btMarkAllEstadosPlan').on('click', (e) => checkAll($('#selEstadosLocalizaPlan li input'), true));
    $('#btUnMarkAllEstadosPlan').on('click', (e) => checkAll($('#selEstadosLocalizaPlan li input'), false));
    $('#btMarkAllEstadosPlan').trigger('click'); // marca todos los tipos al inicio

    // Lista de provincias. Genera html con lista de check de tipos    
    const lisProvincias = [12, 46];
    const htmCkProvincias = genHtmCkProvincias(Global.jsProvincias, lisProvincias);
    $('#selProvLocalizaPlan').html(htmCkProvincias);
    $('#btMarkAllProvPlan').on('click', (e) => checkAll($('#selProvLocalizaPlan li input'), true));
    $('#btUnMarkAllProvPlan').on('click', (e) => checkAll($('#selProvLocalizaPlan li input'), false));

    $('#btMarkProvDelega').on('click', (e) => {
        // Marca todos los elementos check de la delegacio actual
        let idsProvDelega = getIdsDelegacion(Global.GUserInfo[0].idDelegacion);
        checkElementList($('#selProvLocalizaPlan li input'), idsProvDelega);
    });
    // ejecuta al inicio marca de todos de la delegacion actual
    $('#btMarkProvDelega').trigger('click');

    $('#planProveId').val(0);

    $('#btCancelFiltroProvePlan').on('click', (e) => {
        $('#planProveId').val(0);
        $('#planProveTx').val('');
        updatePlanning();
    });

    $('#btSoloAsigProvePlan').on('click', (e) => {
        $('#planProveId').val(9999);
        $('#planProveTx').val('** ASIGNADOS **');
        updatePlanning();
    });

    $('#btSoloNOAsigProvePlan').on('click', (e) => {
        $('#planProveId').val(8999);
        $('#planProveTx').val('** NO ASIGNADOS **');
        updatePlanning();
    });

    $('#ConductorPlanning').parent().hide(); 
    $('#selIncluirPlanConductores').on('click', (e) => {
        if ($('#selIncluirPlanConductores').prop('checked')) {
            $('#selAIncluirPlan input').prop('disabled', true);
            $('#ConductorPlanning').parent().show(); 
            $('#dropProveedorPlan').parent().hide(); 
        }
        else {
            $('#selAIncluirPlan input').prop('disabled', false);
            $('#ConductorPlanning').parent().hide(); 
            $('#dropProveedorPlan').parent().show();
        }
    });
}

const updatePlanning = () => {
    // actualiza formulario de planing en año,mes indicado

    // asigna texto de proveedor seleccionado, ()
    $('#lbdropProveedorPlan').html(getTxtSelectProveedor(parseInt($('#planProveId').val()))); 

    const ano = parseInt($('#cmbAnoPlanning').val());
    const mes = parseInt($('#cmbMesPlanning').val());
    const cellsPlanning = getTablePlanning(ano, mes);

    $('#lbnRegPlanning').html(`Total: ${cellsPlanning.length} Servicios`);

    $('#resumPlanningCond, #resumPlanningAgr').hide();
    // presenta tabla resumenes de servicios agrupados por proveedor y por matricula
    if ($('#selIncluirPlanConductores').prop('checked')) {
        $('#resumPlanningCond').show();
        showResumenConductor(cellsPlanning);
    } else {
        $('#resumPlanningAgr').show();
        showResumenProveedor(cellsPlanning);
    };
    showResumenPropios(cellsPlanning);

    // crea grid    
    createGridPlanning(cellsPlanning, ano, mes);
}   

const showResumenConductor = (services) => {
    /* presenta tabla resumen de servicios agrupados por Conductor
      - Solo de conductores */

    let grConductores = getGroupByConductorPlan(services);

    // Ordena por nombreConductor
    grConductores = grConductores.sort((a, b) => {
        const keyA = a.nombreConductor;
        const keyB = b.nombreConductor;
        return (keyA < keyB) ? -1 : 1;
        return 0;
    });

    $('#lbnRegPlanningCond').html(`${grConductores.length}`);
    const tlbGrid = $('#tbProvPlanningCond');
    creaTablaGeneral(tlbGrid, grConductores, colsFormatgrConductores);
    eventosResumenConductor(tlbGrid);
}

const getGroupByConductorPlan = (services) => {
    // retorna lista de servicios agrupados por conductor
    // Añade col con nombre del conductor . Usa GropuBy e itera sobre las claves
    const gridConductor = Object.groupBy(services, ({ idConductor }) => idConductor);
    const clavesgridConductor = Object.keys(gridConductor);

    // itera/recorre todos los grupo generados a traves de sus claves --
    let grCond = [];
    clavesgridConductor.forEach((i) => {
        grCond.push({ 'id': i, 'nombreConductor': gridConductor[i][0].conductor, 'cuenta': gridConductor[i].length });
    });
    return grCond;
}   

const eventosResumenConductor = function (tbl) {
    rowHigObj(tbl);

    tbl.find('tbody tr').on('click', function (e) {
        $(this).toggleClass('checkRow');

        const idConductor = $(this).find('#id').html();
        className = `p${idConductor}`;
        let cellsP = $(`#detPlanning .${className}`);
        cellsP.toggleClass('checkRowPlanning');
    });
}


const showResumenProveedor = (services) => {
    // presenta tabla resumen de servicios agrupados por proveedor. 
    // De agregados y restaurantes

    // filtra solo los agregados (2) y restaurantes (3)
    const filtered = services.filter((i) => {
        return (i.idTipoCoste == 2 || i.idTipoCoste == 3);
    });
    let grProv = getGroupByProv(filtered);

    // Ordena por nombreProveedor
    grProv = grProv.sort((a, b) => {
        const keyA = a.nombreProveedor;
        const keyB = b.nombreProveedor;
        return (keyA < keyB) ? -1 : 1;
        return 0;
    });

    $('#lbnRegPlanningAgr').html(`${grProv.length}`);
    const tlbGrid = $('#tbProvPlanning');
    creaTablaGeneral(tlbGrid, grProv, colsFormatgrProv);
    eventosResumenProveedor(tlbGrid);
}

const eventosResumenProveedor = function (tbl) {
    rowHigObj(tbl);
    tbl.find('tbody tr').on('click', function (e) {
        $(this).toggleClass('checkRow');

        const idprov = $(this).find('#id').html();
        className = `p${idprov}`; 
        let cellsP = $(`#detPlanning .${className}`);    
        cellsP.toggleClass('checkRowPlanning');
    });
}

const getGroupByProv = (services) => {
    // retorna lista de servicios agrupados por proveedor
    // Añade col con nombre del proveedor  . Usa GropuBy e itera sobre las claves
    const gridProveedor = Object.groupBy(services, ({ idProveedor }) => idProveedor);
    const clavesgridProveedor = Object.keys(gridProveedor);

    // itera/recorre todos los grupo generados a traves de sus claves --
    let grProv = [];
    clavesgridProveedor.forEach((i) => {
        grProv.push({ 'id': i, 'nombreProveedor': gridProveedor[i][0].nombreProveedor, 'cuenta': gridProveedor[i].length });
    });
    return grProv;
}   


const showResumenPropios = (services) => {
    /* presenta tabla resumen de servicios agrupados por matricula (autocar). 
      - Solo de propios */

    // filtra solo los propios (1) y conductores (99)
    const filtered = services.filter((i) => {
        return (i.idTipoCoste == 1 || i.idTipoCoste == 99);
    });
    
    let grPropios = getGroupByMatricula(filtered);

    $('#lbnRegPlanningProp').html(`${grPropios.length}`);
    const tlbGrid = $('#tbProvPlanningProp');
    creaTablaGeneral(tlbGrid, grPropios, colsFormatgrProp);
    eventosResumenPropios(tlbGrid);
}

const getGroupByMatricula = (services) => {
    // retorna lista de servicios agrupados por Matricula
    // Añade columna con matricula  . Usa GropuBy e itera sobre las claves
    const gridPropios = Object.groupBy(services, ({ matricula }) => matricula);
    const clavesgridPropios = Object.keys(gridPropios);

    // itera/recorre todos los grupo generados a traves de sus claves --
    let grProv = [];
    clavesgridPropios.forEach((i) => {
        grProv.push({ 'id': i, 'matricula': gridPropios[i][0].matricula, 'cuenta': gridPropios[i].length });
    });
    return grProv;
}

const eventosResumenPropios = function (tbl) {
    rowHigObj(tbl);

    tbl.find('tbody tr').on('click', function (e) {
        $(this).toggleClass('checkRow');

        const idprov = $(this).find('#matricula').html();
        className = `p${idprov}`;
        let cellsP = $(`#detPlanning .${className}`);
        cellsP.toggleClass('checkRowPlanning');
    });
}

const createGridPlanning = (cellsPlanning, ano, mes) => {
    // crea  grid principal de servicios

    // genera array de rango entre dos fechas
    let fechas = new Date(ano, mes - 1, 1);
    let fechaFin = ultimoDiaMes(fechas);
    const fechasMonth = genFechas(fechas, fechaFin);

    // linea superior de cabecaras con nombre de los días del mes    
    createCabecera(fechasMonth, "#tblPlanningCab");
    createDetails(cellsPlanning, '#tblPlanningDet');
}


const createCabecera = (fechasMonth, domElemen) => {
    // crea cabecera de la tabla de planning
    const tblPlanningCab = document.querySelector(domElemen);
    tblPlanningCab.innerHTML = ''; // limpia cabecera de planning

    const navPanel = document.createElement('nav');
    navPanel.id = 'cabPlanning';
            
    /*  ref:columna a la izquierda con el número de fila
        let dvCabItem = document.createElement('div');
        dvCabItem.innerHTML = `<br>Lin.`;
        navPanel.appendChild(dvCabItem);*/

    fechasMonth.forEach((d) => {
        // obtiene el nombre del dia en español
        let nombreDia = dayNameShort(d);
        let weekDay = d.getDay(); // dia de la semana (0-6)

        // crea item de cabecera
        let dvCabItem = document.createElement('div');
        if (weekDay == 0 ) {
            dvCabItem.className = 'finSemana';
        };
        dvCabItem.id = `${d.getDate()}`;
        dvCabItem.innerHTML = `${d.getDate()}<br>${nombreDia}`;
        navPanel.appendChild(dvCabItem);
    });
    
    tblPlanningCab.appendChild(navPanel);
}

const createDetails = (cellsPlanning, domElemen) => {

    const tblPlanningDet = document.querySelector(domElemen);
    tblPlanningDet.innerHTML = ''; 
    // agrupa por fila
    const grFilas = Object.groupBy(cellsPlanning, ({ fila }) => fila);

    const cellSize = 5;

    // itera con claves de TODAS las fila.
    const keysFilas = Object.keys(grFilas);
    keysFilas.forEach((d) => {
        const detPanel = document.createElement('div');
        detPanel.id = 'detPlanning';
        let fila = d; // fila es la clave del grupo

        /* ref: celda a la izquierda con nº de fila
            let dvDetItem = document.createElement('div');
            dvDetItem.className = 'detlin';dvDetItem.innerHTML = `${fila}`;
            detPanel.appendChild(dvDetItem);*/

        let filaTest = grFilas[fila];
        let ixDia = 1;
        filaTest.forEach((d) => {
            // genera celdas vacias hasta el dia actual        
            if (ixDia < d.dia) {
                createEmptyCells((d.dia - ixDia), detPanel);
                ixDia += d.dia - ixDia;
            };
            ixDia += d.diasTotales;
            let className = 'empty';
            // crea item de detalle
            let dvDetItem = document.createElement('div');
            dvDetItem.id = `${d.idServicio}`;
            dvDetItem.addEventListener("click", () => abrirFrmServicio(d.idServicio));
            dvDetItem.style.width = `${cellSize * d.diasTotales}rem`;

            let orgDes = `${d.origen.substring(0, 6)}-${d.destino.substring(0, 6)}`;  
            let infoPro = '';
            if (d.idProveedor != 0) {
                infoPro = d.nombreProveedor;
                className = ` agregado p${d.idProveedor}`;
            };
            // propio
            if (d.idTipoCoste == 1) {
                className = ` propio p${d.matricula}`;
                infoPro = d.matricula;
            };
            // restaurante
            if (d.idTipoCoste == 3) {
                className = ` resta p${d.idProveedor}`;
            };
            // Conductor
            if (d.idTipoCoste == 99) {
                infoPro = `${d.conductor.substring(0, 15)}(${d.matricula})` ;
                className = ` cond p${d.idConductor}`;
            };
            dvDetItem.className = className;

            // genera tooltip
            let tooltip = document.querySelector('#capaShInfoPlannig');
            dvDetItem.addEventListener("mouseover", (event) => {
                tooltip.innerHTML = `<b>${d.origen}-${d.destino}</b>
                    <br><b>${fechaddmm_hh(new Date(d.salida))}</b> => <b>${fechaddmm_hh(new Date(d.llegada))}</b >
                    <br><b>${infoPro}</b>
                    <br>Localiza:<b> ${d.localizador}</b> Pax:<b>${d.pax}</b>
                    <br><b>${d.nombreTipo}</b>-(<b>${d.nombreEstado}</b>)`;

                tooltip.style.display = 'block';
                tooltip.style.left = `${event.pageX + 10}px`;
                tooltip.style.top = `${event.pageY + 10}px`;
            });
            // oculta tooltip
            dvDetItem.addEventListener("mouseout", (event) => tooltip.style.display = 'none');

            // segunda linea de la celda. Proveedor Matricula o Conductor-Matricula
            let lin2Infocell = infoPro.substring(0, 20);
            // si  ocupa menos de 3 celdas, corta origen y destino a 2 caracteres e informacuonde la segunda linea
            if (d.diasTotales < 3) {
                orgDes = `${d.origen.substring(0, 2)}-${d.destino.substring(0, 2)}`;
                lin2Infocell = lin2Infocell.substring(0, 5);
            };
            dvDetItem.innerHTML = `${orgDes}<br><b>${lin2Infocell}</b>`;

            /*let weekDay = new Date(d.salida).getDay(); // dia de la semana (0-6)
            if (weekDay == 0) dvDetItem.className = 'finSemana';     */

            detPanel.appendChild(dvDetItem);
        });
        tblPlanningDet.appendChild(detPanel);
    });
}

const createEmptyCells = (numCells, detPanel) => {
    for (let i = 0; i < numCells; i++) {
        // crea item de detalle
        let dvDetItem = document.createElement('div');
        detPanel.appendChild(dvDetItem);
    };
}

const getTablePlanning = (ano, mes) => {
    // Asigna información de selección de filtros para recuperar celdas de planning
    let itemsAIncluirCk = $('#selAIncluirPlan li input');
    const lisTipoAIncluir = getOptionsCheck(itemsAIncluirCk);

    let itemsTiposCk = $('#selTiposLocalizaPlan li input');
    const lisTipoLocalizador = getOptionsCheck(itemsTiposCk);

    let itemsEstadosCk = $('#selEstadosLocalizaPlan li input');
    const lisEstadoLocalizador = getOptionsCheck(itemsEstadosCk);

    let itemsProvinciasCk = $('#selProvLocalizaPlan li input');
    const lisProvincias = getOptionsCheck(itemsProvinciasCk);

    const incluirVacios = $('#selIncluirPlanNoAsig').prop('checked');

    // 0-->No hay selección de conductores, 9999->Todos, otro -> Solo conductor con este codigo
    //const conductor = ($('#selIncluirPlanConductores').prop('checked') == true) ? 9999 : 0;
    let conductor = 0;
    if ($('#selIncluirPlanConductores').prop('checked')) {
        conductor = 9999;
        if (parseInt($('#ConductorPlanning').val()) != 0) {
            conductor = parseInt($('#ConductorPlanning').val());
        };
    };

    // recupera tabla de planning
    const selectPlanning = {
        "TiposCostes": lisTipoAIncluir // 1-Propios, 2-Agregados, 3-Restaurantes, 4-Dietas, 5-Guias, 6-Guias Alojamiento, 20-Otros 
        ,"TiposLocalizador": lisTipoLocalizador
        ,"EstadosLocalizador": lisEstadoLocalizador
        ,"Provincias": lisProvincias
        ,"Proveedor": parseInt($('#planProveId').val())
        ,"Usuario": parseInt($('#cmbUserPlanning').val())
        ,"IdAutocar": $('#cmbBusPlanning').val()
        ,"IncluirVacios": incluirVacios// Se incluyen servicios sin proveedor asignado
        , "Conductor": conductor 
    };        
    let cellsPlanning = getCellsPlanning(ano, mes, selectPlanning);

    return cellsPlanning;
};

const getCellsPlanning = (ano, mes, selectPlanning) => {
    // recupera celdas de servicios.
    let selecParam = `Ano=${ano}&Mes=${mes}`;
    let url = `${window.HostIndex}Planning/CreateTablePlanning?${selecParam}`;
    $.ajax({
        type: 'POST', url: url, headers: AJAXHD, async: false,
        data: JSON.stringify(selectPlanning),
        success: (data) => cellsPlanning = data,
        error: function (request, status, error) { alert(request.responseText); }
    });
    return cellsPlanning;
}

const getTxtSelectProveedor = () => {
    // retorna texto de seleción de proveedor
    let idProv = parseInt($('#planProveId').val());
    let provName = $('#planProveTx').val();
    switch (idProv) {
        case 0: return '** TODOS **';
        case 9999: return '** ASIGNADOS **'
        case 8999: return '** NO ASIGNADOS **'
        default: return provName;
    }
}


const shPlanning = () => {
    // ref: SIN USO  actual. Para presentar formulario como modal
    // presentación inicial del formulario de hojas
    const capa = $('#frmPlanning');
    const dialog = capa.get(0); //ref: equivale a document.getElementById("frmHojasRuta");

    dialog.showModal();
    updatePlanning();
}   

