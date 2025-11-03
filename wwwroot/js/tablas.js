var jsTarifa;
var jsTarifaC;

const columDefTiposServicios = [
    { idCol: "codigoTipoServicio", lon: 80, textoCab: "Codigo", alin: "center" }
    , { idCol: "nombreTipoServicio", lon: 300, textoCab: "Tipo de Servicio" }
    , { idCol: "anulado", lon: 60, textoCab: "Anulado", tipo: "ckb", alin: "center" }
];
    

const columDefEstadoServicios = [
    { idCol: "codigoEstadoServicio", lon: 80, textoCab: "Codigo", alin: "center" }
    , { idCol: "nombreEstadoServicio", lon: 300, textoCab: "Estado de Servicio" }
    , { idCol: "anulado", lon: 60, textoCab: "Anulado", tipo: "ckb", alin: "center" }
];

const eventosTablas = () => {


    $('#menuTiposServicios').on('click', (e) => $('#frmTiposServicios').show());
    $('#menuTiposServicios2').on('click', (e) => $('#frmTiposServicios2').show());
    $('#menuEstadoServicios').on('click', (e) => $('#frmEstadoServicios').show());
    $('#menuParametros').on('click', (e) => $('#frmParametros').show());

    $('#ulParametros').on('click', (e) =>  cargaParametrosGenerales());

    $('#menuTiposServicios, #btActTiposServicios').click((e) => actListaTiposServicios());
    $('#menuTiposServicios2, #btActTiposServicios2').click((e) => actListaTiposServicios2());
    $('#selTiposServiciosActivos').change( (e) =>  actListaTiposServicios());
    $('#btInformeTiposLocaliza').click( (e) =>   informeTiposLocaliza('#frmTiposServicios .tblGeneral', "InformeTiposLocaliza.xls") );

    $('#menuEstadoServicios, #btActEstadoServicios').click( (e) => actListaEstadoServicios());
    $('#selEstadoServiciosActivos').change((e) => actListaEstadoServicios());
    $('#btInformeEstadosLocaliza').click((e) => informeEstadosLocaliza('#frmEstadoServicios .tblGeneral', "InformeEstadosLocaliza.xls"));
    $('#btAnadirfrmAlertas').click((e) => anadeAlerta(1));  
    $('#btEliminafrmAlertas').click((e) => eliminaAlerta(1));
    $('#btAnadirfrmAlertasConductores').click((e) => anadeAlerta(2));
    $('#btEliminafrmAlertasConductores').click((e) => eliminaAlerta(2));
};

const cargaParametrosGenerales = () => {
    let url = `${window.apiUrl}ParamGen/?Sociedad?={$('#selSociedadGeneral').val()}`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',   
        success: (js) => {
            Global.ParametrosGenerales.CobroKm = js.cobroKm;
            Global.ParametrosGenerales.CobroMenu = js.cobroMenu;
            Global.ParametrosGenerales.CobroPicnic = js.cobroPicnic;
            Global.ParametrosGenerales.GenerarCostes = js.generarCostes;
            Global.ParametrosGenerales.DiasCorreoVencimiento = js.diasCorreoVencimiento;
            Global.ParametrosGenerales.DiasCorreoVencimientoConductores = js.diasCorreoVencimientoConductores;
            Global.ParametrosGenerales.DiasAvisoVencimiento = js.diasAvisoVencimiento;
            Global.ParametrosGenerales.DiasAvisoVencimientoConductores = js.diasAvisoVencimientoConductores;

            $('#ParamCobroKm').val(String(formatNum(Global.ParametrosGenerales.CobroKm.toFixed(3))));                
            $('#ParamCobroMenuFrm').val(String(formatNum(Global.ParametrosGenerales.CobroMenu.toFixed(3))));                
            $('#ParamCobroPicnicFrm').val(String(formatNum(Global.ParametrosGenerales.CobroPicnic.toFixed(3))));
            
            $('#ckParamGenerarCostes').prop('checked', false);
            if (Global.ParametrosGenerales.GenerarCostes == 1)
                $('#ckParamGenerarCostes').prop('checked', true);
            $('#ParamKmsAvisoVencimiento').val(Global.ParametrosGenerales.KmsAvisoVencimiento);
            $('#ParamDiasAvisoVencimiento').val(Global.ParametrosGenerales.DiasAvisoVencimiento);
            $('#ParamDiasEnvioCorreos').val(Global.ParametrosGenerales.DiasCorreoVencimiento);
            $('#ParamDiasAvisoVencimientoConductores').val(Global.ParametrosGenerales.DiasAvisoVencimientoConductores);
            $('#ParamDiasEnvioCorreosConductores').val(Global.ParametrosGenerales.DiasCorreoVencimientoConductores);
            
        },
        error: function (request, status, error) { alert(request.responseText); }
    });
    // de momento no se permite modificacion del formulario
    //$('#frmParametros :input').attr('disabled', true); 
    actListaAlertas();
    loadAlertas();
};

// #region TiposServicios --------------------

const actListaTiposServicios = () => {
    let js = getListTypeLocaliza($("#selTiposServiciosActivos").val());
    $('#lbnRegTiposServicios').html(js.length + ' lin.');
    creaTablaGeneral('#tbTiposServicios', js, columDefTiposServicios);    
};


const getListTypeLocaliza =  (canceled) => {
    let js;
    let url = `${window.apiUrl}TypeLocaliza?canceled=${canceled}`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success:  (data) => {
            $('#DvAct').hide();
            js = data;
        },
        error: function (request, status, error) { alert(request.responseText); }
    });
    return js;
}

const actListaTiposServicios2 = () => {
    let js = getListTypeServices($("#selTiposServiciosActivos2").val());
    $('#lbnRegTiposServicios2').html(js.length + ' lin.');
    creaTablaGeneral('#tbTiposServicios2', js, columDefTiposServicios);
};

const getListTypeServices = (canceled) => {
    let js;
    let url = `${window.apiUrl}TypeServices?canceled=${canceled}`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success: (data) => {
            $('#DvAct').hide();
            js = data;
        },
        error: function (request, status, error) { alert(request.responseText); }
    });
    return js;
}


const informeTiposLocaliza =  (tbl, nInforme) => {
    // genera informe en excel  recibe tabla/grid html como parametro        
    let TablaGrid = genGridObj(tbl);//         
    let paramInforme = {
        Cabecera: TablaGrid.Cabecera,
        Detalles: TablaGrid.Detalles,
        Titulo: 'Informe de Tipos de Localizadores',
        TextoSeleccion: 'Seleccion: ',
        TextoPie: '',
        nInforme: nInforme,
    };
    paramInforme.TextoSeleccion += ($("#selTiposServiciosActivos").val() != 2) ? ' Solo ' + $("#selTiposServiciosActivos option:selected").text() : "";
    openPostUrl('/informe/Excel/GenerateGridExcel', paramInforme, paramInforme.nInforme);
}

// #endregion TiposServicios -




// #region EstadoServicios --------------------

const actListaEstadoServicios =() => {
    let js = getListStateLocaliza($("#selEstadoServiciosActivos").val());
    $('#lbnRegEstadoServicios').html(js.length + ' lin.');
    creaTablaGeneral('#tbEstadoServicios', js, columDefEstadoServicios);
};

const getListStateLocaliza =  (canceled) => {
    let js = "";
    let url = `${window.apiUrl}Statelocaliza?Canceled=${canceled}`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success:  (data) => {
            $('#DvAct').hide();
            js = data;
        },
        error: function (request, status, error) { alert(request.responseText); }
    });
    return js;
}

const informeEstadosLocaliza =  (tbl, nInforme) => {
    let TablaGrid = genGridObj(tbl);         
    let paramInforme = {
        Cabecera: TablaGrid.Cabecera,
        Detalles: TablaGrid.Detalles,   
        Titulo: 'Informe de Estados de Localizadores',
        TextoSeleccion: 'Seleccion: ',
        TextoPie: '',
        nInforme: nInforme,
    };
    paramInforme.TextoSeleccion += ($("#selEstadoServiciosActivos").val() != 2) ? ' Solo ' + $("#selEstadoServiciosActivos option:selected").text() : "";
    openPostUrl('/informe/Excel/GenerateGridExcel', paramInforme, paramInforme.nInforme);
}

// #endregion EstadoServicios 



// #region TiposCostes --------------------

const getListTypeCoste =  () => {
    let js;
    let url = `${window.apiUrl}TypeCoste`;
    $.ajax({
        url: url, type: 'GET', headers: AJAXHD, async: false,
        data: '',
        success:  (data) => {
            $('#DvAct').hide();
            js = data;
        },
        error: function (request, status, error) { alert(request.responseText); }
    });
    return js;
}

// #endregion TiposCostes -



const openPostUrl =  (url, jsonParam, fileName) => {
    $('#msgAct').show();
    var headers = new Headers();
    headers.append('content-type', 'application/json');
    fetch(url, {
        'method': 'POST', 'headers': headers,
        'body': JSON.stringify(jsonParam),
    })
        .then(resp => resp.blob())
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);

            $('#msgAct').hide();
        })
}

const openPostUrl_TEST_Timeout =  (url, jsonParam, fileName) => {

    const controller = new AbortController();    
    const timeoutId = setTimeout(() => controller.abort(), 150000); // 150 second timeout
 
    var headers = new Headers();
    headers.append('content-type', 'application/json');
    fetch(url,      {
        'method': 'POST', 'headers': headers,
        'body': JSON.stringify(jsonParam),
        'signal': controller.signal,        
        }   
    )
    .then(resp => resp.blob())
    .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
    })
}

// region #alertas 
const columDefAlertas = [
    { idCol: "idUsuario", lon: 40, textoCab: "Id", alin: "right" }
    , { idCol: "nombreUsuario", lon: 110, textoCab: "Nombre Usuario " }
    , { idCol: "userMail", lon: 300, textoCab: "Correo" }
    , { idCol: "anulado", lon: 60, textoCab: "Activo", tipo: "ckb", alin: "center" }
    , { idCol: "codigo", lon: 30, textoCab: "CA", alin: "center" }
];

const actListaAlertas = function () {
        js1 = recListaAlertas(1);
        js2 = recListaAlertas(2);
        creaTablaAlertas('#tbAlertas', js1, 1); 
        creaTablaAlertas('#tbAlertasConductores', js2,2); 
    };

const recListaAlertas= function (tipo) {
        let js = '';
        let urlSelec = `${window.apiUrl}Alert/GetListPerType?tipo=${tipo}`;       
        $.ajax({
            type: 'GET', url: urlSelec,
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, async: false,
            data: '',
            success: function (data) {
                js = data; if (tipo == 1) { jsTarifa = data; } else { jsTarifaC = data; } },
            error: function (request, status, error) { alert(JSON.parse(request.responseText).Message); }
        });
    return js;
};

 const creaTablaAlertas = function (tbl, js,tipo) {
    creaTablaGeneral(tbl, js, columDefAlertas);
     eventosTablaParametros(tbl, js,tipo);  
};

const loadAlertas = () => {
    let js = getUser(0);

    $(selAlertas).html('');
    var options;
    $.each(js, (i, item) => {
        let style = (item.anulada) ? 'style="color:red;" ' : '';
        options += `<option value='${item.idUsuario}' ${style} >${item.nombreUsuario}</option>`;
    });
    $(selAlertas).append(options);


    $(selAlertasConductores).html('');
    var options;
    $.each(js, (i, item) => {
        let style = (item.anulada) ? 'style="color:red;" ' : '';
        options += `<option value='${item.idUsuario}' ${style} >${item.nombreUsuario}</option>`;
    });
    $(selAlertasConductores).append(options);


}; 


const anadeAlerta = function (tipo) {
    var selector = '#selAlertas';
    if (tipo == 2) {
        selector = '#selAlertasConductores';
    }
    var user = $(selector).val();
    var existe = false;
    var i = 0;
    let js = getUser(user);
    let urlSave = `${window.apiUrl}Alert/Save?tipo=${tipo}`;
    $.each(js, (i, item) => {
        var reg = {
            IdUsuario: item.idUsuario
            , IdDelegacion: item.idDelegacion
            , Anulado: item.Anulado
            , UserMail: item.UserMail
            , Codigo: -1
        };
        if (tipo == 1) {
            for (i = 0; i < jsTarifa.length; i++) {
                if (jsTarifa[i].idUsuario == item.idUsuario) {
                    existe = true;
                }
            }
        }
        else {
            for (i = 0; i < jsTarifaC.length; i++) {
                if (jsTarifa[i].idUsuario == item.idUsuario) {
                    existe = true;
                }
            }
        }
       
        if (!existe) { 
            $.ajax({
                type: 'PUT', url: urlSave,
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, async: false,
                data: JSON.stringify(reg),
                success: function (data) { resul = data; },
                error: function (request, status, error) { alert(JSON.parse(request.responseText).Message); }
            });
        }           
    });
    actListaAlertas();
}

// endregion #alertas --

const eventosTablaParametros = (tbl, js,tipo) => {

    rowHig(tbl);

    //$(tbl + ' tbody tr ').unbind('click');

    //$(tbl + ' :input:checkbox').on('click', (e) => activaAlerta());

    var selector = '#selAlertas';
    if (tipo == 2) {
        selector = '#selAlertasConductores';
    }

    $(tbl + ' :input').attr('disabled', true);
    $(selector).attr('disabled', false);
   
    $(tbl + ' :input:checkbox').click(function (e) { 
        e.stopPropagation();
        activaAlerta(this.checked,tipo);      
    });

    $(tbl + ' tbody tr ').click(function (e) {
        if (tipo == 1) {
            Global.indiceAlerta = $(this).index();
            let filaJs = jsTarifa[Global.indiceAlerta];
            Global.CodigoAlerta = filaJs.codigo;
        }
        else {
            Global.indiceAlertaC = $(this).index();
            let filaJsC = jsTarifaC[Global.indiceAlertaC];
            Global.CodigoAlertaC = filaJsC.codigo;
        }               
        $(tbl + ' tbody tr').removeClass('selFila');
        $(this).addClass('selFila');
        $(tbl + ' :input').attr('disabled', true);
        $(this).find("input").attr("disabled", false);
    });
}


const eliminaAlerta = function (tipo) {
    if (tipo == 1) {
        var codigo = Global.CodigoAlerta;
    }
    else {
        var codigo = Global.CodigoAlertaC;
    }
    
    if (codigo != '') {
        let urlSelec = window.apiUrl + `Alert/Delete?Codigo=${codigo}&tipo=${tipo}`;
        $.ajax({
            type: 'DELETE', url: urlSelec,
            headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, async: false,
            data: '',
            success: function (data) { },
            error: function (request, status, error) { alert(JSON.parse(request.responseText).Message); }
        });
    }
    else {
        alert('Seleccione una alerta')
    }
    actListaAlertas();
}
const activaAlerta = function (checked,tipo) {
    if (tipo == 1) {
        var codigo = Global.CodigoAlerta;
    }
    else {
        var codigo = Global.CodigoAlertaC;
    }
    if (codigo != '') {
        let filaJs;
        if (tipo == 1) {
             filaJs = jsTarifa[Global.indiceAlerta];     
        }
        else {
             filaJs = jsTarifaC[Global.indiceAlertaC];     
        }       
        let urlSave = `${window.apiUrl}Alert/Save`;        
            var reg = {
                IdUsuario: filaJs.idUsuario
                , Anulado: checked
                , UserMail: filaJs.userMail
                , Codigo: codigo
            };
            $.ajax({
                type: 'PUT', url: urlSave,
                headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, async: false,
                data: JSON.stringify(reg),
                success: function (data) { resul = data; },
                error: function (request, status, error) { alert(JSON.parse(request.responseText).Message); }
            });       
    }
    //actListaAlertas();
    
}


