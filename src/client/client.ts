import * as formStructure from "rel-enc/dist/client/form-structure";
import {html} from "js-to-html";
import * as myOwn from "myOwn";
import * as TypedControls from "typed-controls";
import * as bestGlobals from "best-globals";

var FIRST_TIME_LOADED=true;

//encabezados
const F_2 =  {formId:'F:F2' ,primerEdad:1 , iconFileName:'01_residencia.png'     , soloSi:'2_2', copiaElPrimero:true};
const F_3 =  {formId:'F:F3' ,primerEdad:0 , iconFileName:'02_vivienda.png'       , soloSi:'3_1'};
const F_4 =  {formId:'F:F4' ,primerEdad:0 , iconFileName:'03_educacion.png'      , soloSi:'4_1'};
const F_5 =  {formId:'F:F5' ,primerEdad:10, iconFileName:'04_trabajo.png'        , soloSi:'5_1'};
const F_6 =  {formId:'F:F6' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'};
const F_7 =  {formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'};
const F_8 =  {formId:'F:F8' ,primerEdad:0 , iconFileName:'07_conyuge.png'};
const F_9 =  {formId:'F:F9' ,primerEdad:0 , iconFileName:'08_familia_politica.png'};
const F_10 = {formId:'F:F10',primerEdad:0 , iconFileName:'09_hijos.png'};
const F_11 = {formId:'F:F11',primerEdad:0 , iconFileName:'10_anticonceptivos.png'};
const F_12 = {formId:'F:F12',primerEdad:0 , iconFileName:'11_discapacidad.png'};

//resto celdas
const F_Lug_R =   {formId:'F:Lug-R'  ,annio:'2a' , edad:'2b' , casilleroForIcon:'2_3'};
const F_Viv_P =   {formId:'F:Viv-P'  ,annio:'3a' , edad:'3b' , casilleroForIcon:null};
const F_Edu =     {formId:'F:Edu'    ,annio:'4a' , edad:'4b' , casilleroForIcon:'4_2'};
const F_Mer_T =   {formId:'F:Mer-T'  ,annio:'5a' , edad:'5b' , casilleroForIcon:null};
const F_Tra_NR =  {formId:'F:Tra-NR' ,annio:'6a' , edad:'6b' , casilleroForIcon:['6_2A','6_2B','6_2C','6_2D','6_2E','6_3']};
const F_Fam_O =   {formId:'F:Fam-O'  ,annio:'7a' , edad:'7b' , casilleroForIcon:''};
const F_T_Cony =  {formId:'F:T-Cony' ,annio:'8a' , edad:'8b' , casilleroForIcon:''};
const F_Fam_P =   {formId:'F:Fam-P'  ,annio:'9a' , edad:'9b' , casilleroForIcon:''};
const F_H_Hijos = {formId:'F:H-Hijos',annio:'10a', edad:'10b', casilleroForIcon:''};
const F_Antic =   {formId:'F:Antic'  ,annio:'11a', edad:'11b', casilleroForIcon:'11_1'};//en el pdf dice 11_3
const F_Disc =    {formId:'F:Disc'   ,annio:'12a', edad:'12b', casilleroForIcon:''};

const F_F_Cony =  {formId:'F:F-Cony' };
const F_F_Hijos = {formId:'F:F-Hijos'};

const IMAGE_SIZE = "60";

var TODAVIA_NO:{[key:string]:HTMLImageElement[]}={
    [F_Lug_R.formId]:[],
    [F_Viv_P.formId]:[],
    [F_Edu.formId]:[],
    [F_Mer_T.formId]:[],
    [F_Tra_NR.formId]:[],
    [F_Fam_O.formId]:[],
    [F_Fam_P.formId]:[],
    [F_Antic.formId]:[],
    [F_Disc.formId]:[]
}
var TODAVIA_NO_MULTIPLE:{[key:string]:HTMLImageElement[][]}={
    [F_T_Cony.formId]:[],
    [F_H_Hijos.formId]:[],
}

var savesClientEder={
    validateDepot:formStructure.FormManager.prototype.validateDepot
}

function getElementIndex(formManager:formStructure.FormManager,analysisUnit:string,annio:number,edad:number, varnameAnnio:string, varnameEdad:string):number{
    var index:number = formManager.formData[analysisUnit].findIndex(function(annioPersona:any){
        return annioPersona[varnameAnnio] == annio || annioPersona[varnameEdad] == edad
    });
    return index
}
function getElementIndexAfter(formManager:formStructure.FormManager,analysisUnit:string,annio:number,edad:number, varnameAnnio:string, varnameEdad:string):number{
    var index:number = formManager.formData[analysisUnit].findIndex(function(annioPersona:any){
        return annioPersona[varnameAnnio] > annio || annioPersona[varnameEdad] > edad
    });
    return index
}
function getCasillerosVarnamesForAnnioAndEdad(formManager:formStructure.FormManager, formId:string){
    var casilleroIdAnnio:string;
    var casilleroIdEdad:string;
    switch(formId) { 
        case F_Lug_R.formId: {
            casilleroIdAnnio=F_Lug_R.annio;
            casilleroIdEdad =F_Lug_R.edad;
            break;
        }
        case F_Viv_P.formId: {
            casilleroIdAnnio=F_Viv_P.annio;
            casilleroIdEdad=F_Viv_P.edad;
            break;
        }
        case F_Edu.formId: {
            casilleroIdAnnio=F_Edu.annio;
            casilleroIdEdad=F_Edu.edad;
            break;
        }
        case F_Mer_T.formId: {
            casilleroIdAnnio=F_Mer_T.annio;
            casilleroIdEdad=F_Mer_T.edad;
            break;
        }
        case F_Tra_NR.formId: {
            casilleroIdAnnio=F_Tra_NR.annio;
            casilleroIdEdad=F_Tra_NR.edad;
            break;
        }
        case F_Fam_O.formId: {
            casilleroIdAnnio=F_Fam_O.annio;
            casilleroIdEdad=F_Fam_O.edad;
            break;
        }
        case F_T_Cony.formId: {
            casilleroIdAnnio=F_T_Cony.annio;
            casilleroIdEdad=F_T_Cony.edad;
            break;
        }
        case F_Fam_P.formId: {
            casilleroIdAnnio=F_Fam_P.annio;
            casilleroIdEdad=F_Fam_P.edad;
            break;
        }
        case F_H_Hijos.formId: {
            casilleroIdAnnio=F_H_Hijos.annio;
            casilleroIdEdad=F_H_Hijos.edad;
            break;
        }
        case F_Antic.formId: {
            casilleroIdAnnio=F_Antic.annio;
            casilleroIdEdad=F_Antic.edad;
            break;
        }
        case F_Disc.formId: {
            casilleroIdAnnio=F_Disc.annio;
            casilleroIdEdad=F_Disc.edad;
            break;
        }
        default: {
           throw new Error('el id de formulario no existe')
        }
    }
    //buscar varnames annio y edad en subform
    var infoCasillero = formManager.surveyManager.surveyMetadata.structure[formId];
    var varnameAnnio = formManager.searchCasilleroByIdCasillero(casilleroIdAnnio, true, infoCasillero).data.var_name;
    var varnameEdad = formManager.searchCasilleroByIdCasillero(casilleroIdEdad, true, infoCasillero).data.var_name;
    if(!varnameAnnio || !varnameEdad){
        throw new Error("Casillero annio debe ser: " + casilleroIdAnnio + " y casillero edad debe ser: " + casilleroIdEdad +  " dentro del formulario " + infoCasillero.data.casillero);   
    }
    return {varnameAnnio, varnameEdad}
}

function loadFormFor(formManager:formStructure.FormManager, formId:string ,analysisUnit:string, annio:number, edad:number, callerElement:HTMLElement, stack?:{analysisUnit?:string, position?:number, formId:string}[]):number|undefined{
    var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formManager, formId)
    try{
        var newFormData = formManager.formData;
        if(stack){
            var formManagerForSon = getFormManagerForStack(formManager,formId,stack);
            newFormData=formManagerForSon.formData;
        }
        var index:number = getElementIndex(stack?formManagerForSon:formManager,analysisUnit,annio,edad,varnameAnnio,varnameEdad);
        if(index<0){
            //Creo elemento y precargo annio y edad
            var newData = (stack?formManagerForSon:formManager).createAndAddAnalysisUnit(analysisUnit);
            newData[varnameAnnio]=annio;
            newData[varnameEdad]=edad;
            index = (stack?formManagerForSon:formManager).formData[analysisUnit].length-1;
        }
        //levanto form
        var infoCasillero = formManager.surveyManager.surveyMetadata.structure[formId];
        var nombreFormulario = infoCasillero.data.casillero;
        var agregarOtroIgual=false;
        formStructure.FormManager.loadForm(nombreFormulario, newFormData[analysisUnit][index],analysisUnit, index+1,  formManager, callerElement, null,true, agregarOtroIgual);
    }catch(err){
        window.scrollTo(0,0);
        throw new Error('Error al buscar el varname. ' + err.message);
    }
}
function createImgForLoadHeaderForm(formManager:formStructure.FormManager, formId:string, iconFileName:string):HTMLImageElement{
    var infoCasillero = formManager.surveyManager.surveyMetadata.structure[formId];
    var nombreFormulario = infoCasillero.data.casillero;
    var img = html.img({width:IMAGE_SIZE, height:IMAGE_SIZE}).create();
    img.src = my.path.img + iconFileName;
    img.alt = iconFileName;
    var addToNavigationStack = true;
    img.onclick=function(){
        formManager.surveyManager.iluminarEncabezados = false;
        formManager.surveyManager.headerName = infoCasillero.data.nombre;
        formStructure.FormManager.loadForm(
            nombreFormulario,
            formManager.formData, 
            formManager.content.data.unidad_analisis, 
            formManager.iPosition,  
            formManager, 
            img, 
            null, 
            addToNavigationStack,
            false
        );
    }
    return img
}
function getRespuesta(formManager:formStructure.FormManager, formData:any, idCasilleroRespuesta:string, infoCasillero:formStructure.InfoCasillero){
    var varnameRespuesta = formManager.searchCasilleroByIdCasillero(idCasilleroRespuesta,true,infoCasillero).data.var_name;
    if(!varnameRespuesta){
        throw new Error('no se encuentra varname para casillero ' + idCasilleroRespuesta + 'dentro del form ' + infoCasillero.data.casillero)
    }
    return formData[varnameRespuesta];
}
function getIconForAnswer(formManager:formStructure.FormManager, formId: string, index:number, analysisUnit: string):string{
    var path=my.path.img;
    var infoCasilleroForFormId = formManager.surveyManager.surveyMetadata.structure[formId];
    switch(formId) { 
        case F_Lug_R.formId: {
            var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], F_Lug_R.casilleroForIcon,infoCasilleroForFormId);
            switch(respuesta){
                case '1': {
                    return path+= '01_caba.png';
                }
                case '2': {
                    return path+= '01_bsas.png';
                }
                case '3': {
                    return path+= '01_otra_prov.png';
                }
                case '4': {
                    return path+= '01_otro_pais.png';
                }
                case '88': {
                    return path+= 'ns.png';
                }
                case '99': {
                    return path+= 'nc.png';
                }
                default:{
                    return path+= 'inc.png';
                }
            }
        }
        case F_Viv_P.formId: {
            return path+='02_mudanza.png';
        }
        case F_Edu.formId: {
            var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], F_Edu.casilleroForIcon,infoCasilleroForFormId);
            switch(respuesta){
                case '1': {
                    return path+= '03_jardin_maternal.png';
                }
                case '2': {
                    return path+= '03_jardin.png';
                }
                case '3': {
                    return path+= '03_primaria.png';
                }
                case '4': {
                    return path+= '03_secundaria.png';
                }
                case '5': {
                    return path+= '03_terciario.png';
                }
                case '6': {
                    return path+= '03_universitario.png';
                }
                case '7': {
                    return path+= '03_postgrado.png';
                }
                case '8': {
                    return path+= '03_especial.png';
                }
                default:{
                    return path+= 'inc.png';
                }
            }
        }
        case F_Mer_T.formId: {
            return path+='04_cambio_trabajo.png';
        }
        case F_Tra_NR.formId: {
            return path+= '01_residencia.png';
        }
        case F_Fam_O.formId: {
            return path+= '01_residencia.png';
        }
        case F_T_Cony.formId: {
            return path+= '01_residencia.png';
        }
        case F_Fam_P.formId: {
            return path+= '01_residencia.png';
        }
        case F_H_Hijos.formId: {
            return path+= '01_residencia.png';
        }
        case F_Antic.formId: {
            var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], F_Antic.casilleroForIcon,infoCasilleroForFormId);
            switch(respuesta){
                case '0': {
                    return path+= '10_no_usa.png';
                }
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
                case '10':
                case '11': {
                    return path+= '10_usa.png';
                }
                case '88': {
                    return path+= 'ns.png';
                }
                case '99': {
                    return path+= 'nc.png';
                }
                default:{
                    return path+= 'inc.png';
                }
            }
        }
        case F_Disc.formId: {
            return path+= '01_residencia.png';            
        }
    }
}
function getFormManagerForStack(formManager: formStructure.FormManager, formId: string, stack:{analysisUnit?:string, position?:number, formId:string}[]):formStructure.FormManager{
    var newFormData=formManager.formData;
    stack.forEach(function(stackElement){
        if(stackElement.analysisUnit && stackElement.position){
            newFormData=newFormData[stackElement.analysisUnit][stackElement.position-1];
        }
        /*var infoCasillero = formManager.surveyManager.surveyMetadata.structure[formId];
        var nombreFormulario = infoCasillero.data.casillero;*/
        //formManager.addToStack({analysisUnit:stackElement.analysisUnit, callerElement:null, formData: newFormData, formId:stackElement.formId, formName:nombreFormulario,iPosition: stackElement.position,scrollY:0, varname:null})
    })
    var formManagerForSon = new formStructure.FormManager(formManager.surveyManager,formId,newFormData,formManager.stack);
    return formManagerForSon
}
function createImgForOpenOrCreateForm(formManager:formStructure.FormManager, formId:string ,analysisUnit:string, annio:number, edad:number, stack?:{analysisUnit?:string, position?:number, formId:string}[],colIndex?:number):HTMLImageElement{
    try{
        if(stack){
            var formManagerForSon = getFormManagerForStack(formManager, formId, stack)
        }
        var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(stack?formManagerForSon:formManager, formId)
        //busco si existe elemento
        var index:number = getElementIndex(stack?formManagerForSon:formManager,analysisUnit,annio,edad,varnameAnnio,varnameEdad);
        var img = html.img({width:IMAGE_SIZE, height:IMAGE_SIZE}).create();
        colorearColumna(formManager);
        if(index>=0){
            var iconPath = getIconForAnswer(stack?formManagerForSon:formManager, formId, index, analysisUnit)
            img.src = iconPath;
        }else{
            var indexAfter:number = getElementIndexAfter(stack?formManagerForSon:formManager,analysisUnit,annio,edad,varnameAnnio,varnameEdad);
            var formIdListo = !!sessionStorage.getItem('survey-'+formManager.surveyManager.surveyId+'form-id-'+formId+'-ready');
            if(indexAfter>=0 || formIdListo){
                img.src = my.path.img + '00_relleno.png';
            }else{
                if(colIndex){
                    if(!TODAVIA_NO_MULTIPLE[formId][colIndex-1]){
                        TODAVIA_NO_MULTIPLE[formId][colIndex-1]=[];
                    }
                    TODAVIA_NO_MULTIPLE[formId][colIndex-1].push(img);
                }else{
                    TODAVIA_NO[formId].push(img);
                }
            }
        }
        img.onclick=function(){
            loadFormFor(formManager,formId,analysisUnit,annio,edad, img, stack);
        }
        return img
    }catch(err){
        window.scrollTo(0,0);
        throw new Error('Error al buscar el varname. ' + err.message);
    }
}
function colorearColumna(formManager: formStructure.FormManager){
    var surveyManager=formManager.surveyManager;
    var styleElement = document.getElementById('serie-tiempo-style');
    if(!styleElement){
        styleElement = html.style({id:'serie-tiempo-style'}).create();
        document.head.appendChild(styleElement);
    }
    if(!surveyManager.columnaAIluminar){
        surveyManager.columnaAIluminar=3;
        surveyManager.iluminarEncabezados=true;
    }
    var queElemento=surveyManager.iluminarEncabezados?'th':'td';
    styleElement.textContent='table#serie-tiempo tr '+queElemento+':nth-child('+surveyManager.columnaAIluminar+') { background-color: #FFF }';
    var div=formManager.elements['tabla-annio-edad'].children[0]
    if(surveyManager.iluminarEncabezados){
        div.textContent='EDER'
    }else{
        div.textContent=formManager.surveyManager.headerName;
    }
}
function createReadyOrEndImage(formManager: formStructure.FormManager, formId:string,index?:number):HTMLImageElement{
    if(FIRST_TIME_LOADED){
        sessionStorage.removeItem('survey-'+formManager.surveyManager.surveyId+'form-id-'+formId+'-ready');//REVISAR para que se borre al recargar
    }
    var formIdListo = sessionStorage.getItem('survey-'+formManager.surveyManager.surveyId+'form-id-'+formId+'-ready');
    var readyOrEndImg;
    var createImg = function createImg(){
        var img=html.img({width:IMAGE_SIZE, height:IMAGE_SIZE}).create();
        img.src=my.path.img+'00_fin.png';
        return img;
    }
    if(formIdListo){
        readyOrEndImg=createImg();
    }else{
        readyOrEndImg=html.img({class:'boton-listo',width:IMAGE_SIZE, height:IMAGE_SIZE,src:my.path.img+'00_listo.png'}).create();
        readyOrEndImg.onclick=function(){
            sessionStorage.setItem('survey-'+formManager.surveyManager.surveyId+'form-id-'+formId+(index?('-'+index):'')+'-ready','1');
            var img=createImg();
            this.style.display='none';
            var parentTh=document.getElementById(formId+(index?('-'+index):'')+'-ready') as HTMLTableDataCellElement;
            parentTh.appendChild(img);
            if(index){
                TODAVIA_NO_MULTIPLE[formId][index-1].forEach(function(todaviaNoImg:HTMLImageElement){
                    todaviaNoImg.src=my.path.img+'00_relleno.png';
                })
            }else{
                TODAVIA_NO[formId].forEach(function(todaviaNoImg:HTMLImageElement){
                    todaviaNoImg.src=my.path.img+'00_relleno.png';
                })
            }
            formManager.surveyManager.columnaAIluminar = parentTh.cellIndex+2;
            formManager.surveyManager.iluminarEncabezados = true;
            colorearColumna(formManager);
        }
    }
    return readyOrEndImg;
}
function ocultarBotonera(formManager:formStructure.FormManager){
    var formsToHide=[
        F_2.formId,
        F_3.formId,
        F_4.formId,
        F_5.formId,
        F_6.formId,
        F_7.formId,
        F_8.formId,
        F_9.formId,
        F_10.formId,
        F_11.formId,
        F_12.formId,
        F_Lug_R.formId,
        F_Viv_P.formId,
        F_Edu.formId,
        F_Mer_T.formId,
        F_Tra_NR.formId,
        F_Fam_O.formId,
        F_T_Cony.formId,
        F_Fam_P.formId,
        F_H_Hijos.formId,
        F_Antic.formId,
        F_Disc.formId,
        F_F_Cony.formId,
        F_F_Hijos.formId
    ];
    if(formsToHide.includes(formManager.formId)){
        document.getElementById("guardar-top-button").style.display='none';
        document.getElementById("devolver-top-button").style.display='none';
        document.getElementById("guardar-bottom-button").style.display='none';
        document.getElementById("devolver-bottom-button").style.display='none';
        document.getElementById("idCaso").style.display='none';
    }else{
        document.getElementById("guardar-top-button").style.display='block';
        document.getElementById("devolver-top-button").style.display='block';
        document.getElementById("guardar-bottom-button").style.display='block';
        document.getElementById("devolver-bottom-button").style.display='block';
        document.getElementById("idCaso").style.display='block';
    }
}
formStructure.SurveyManager.performCustomActionForLoadedFormManager = function performCustomActionForNewFormManager(formManager:formStructure.FormManager){
    console.log("myForm:", formManager)
    ocultarBotonera(formManager)
    var bloqueTablaDiv:HTMLDivElement = formManager.elementsByIdCasillero['tabla-annio-edad']
    if(bloqueTablaDiv){
        /*QUITAR GENERALIZACION*/
        var annio = 1986;
        var edad = 0;
        /* FIN QUITAR GENERALIZACION*/
        var cantCon=formManager.formData.conyuges.length||1;
        var cantHijos=formManager.formData.hijos.length||1;
        var tablaResumen = html.table({id:'serie-tiempo'},[
            html.tr({},[
                html.th('año'),
                html.th('edad'),
                html.th([createImgForLoadHeaderForm(formManager,F_2.formId,F_2.iconFileName)]),
                html.th([createImgForLoadHeaderForm(formManager,F_3.formId,F_3.iconFileName)]),
                html.th([createImgForLoadHeaderForm(formManager,F_4.formId,F_4.iconFileName)]),
                html.th([createImgForLoadHeaderForm(formManager,F_5.formId,F_5.iconFileName)]),
                html.th([createImgForLoadHeaderForm(formManager,F_6.formId,F_6.iconFileName)]),
                html.th([createImgForLoadHeaderForm(formManager,F_7.formId,F_7.iconFileName)]),
            ].concat(bestGlobals.serie(1,cantCon).map(n=>
                html.th([createImgForLoadHeaderForm(formManager,F_8.formId,F_8.iconFileName)]),
            )).concat([
                html.th([createImgForLoadHeaderForm(formManager,F_9.formId,F_9.iconFileName)]),                
            ]).concat(bestGlobals.serie(1,cantHijos).map(n=>
                html.th([createImgForLoadHeaderForm(formManager,F_10.formId,F_10.iconFileName)]),
            )).concat([
                html.th([createImgForLoadHeaderForm(formManager,F_11.formId,F_11.iconFileName)]),
                html.th([createImgForLoadHeaderForm(formManager,F_12.formId,F_12.iconFileName)]),
            ])).create()
        ]).create();
        var toYear = bestGlobals.datetime.now().parts.year;
        var analysisUnitAnniosPersonas = 'annios_personas'
        var analysisUnitAnniosConyuges = 'annios_conyuges'
        var analysisUnitAnniosHijos = 'annios_hijos'
        while(annio<=toYear){
            tablaResumen.appendChild(
                html.tr({},[
                    html.td(annio.toString()),
                    html.td(edad.toString()),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Lug_R.formId,analysisUnitAnniosPersonas,annio,edad)]),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Viv_P.formId,analysisUnitAnniosPersonas,annio,edad)]),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Edu.formId,analysisUnitAnniosPersonas,annio,edad)]),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Mer_T.formId,analysisUnitAnniosPersonas,annio,edad)]),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Tra_NR.formId,analysisUnitAnniosPersonas,annio,edad)]),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Fam_O.formId,analysisUnitAnniosPersonas,annio,edad)]),
                ].concat(bestGlobals.serie(1,cantCon).map(n=>
                    html.td({},[formManager.formData.conyuges.length?createImgForOpenOrCreateForm(formManager,F_T_Cony.formId,analysisUnitAnniosConyuges,annio,edad,[{formId:F_8.formId}, {analysisUnit:'conyuges', position:n, formId:F_F_Cony.formId}],n):null]),
                )).concat([
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Fam_P.formId,analysisUnitAnniosPersonas,annio,edad)]),
                ]).concat(bestGlobals.serie(1,cantHijos).map(n=>
                    html.td({},[formManager.formData.hijos.length?createImgForOpenOrCreateForm(formManager,F_H_Hijos.formId,analysisUnitAnniosHijos,annio,edad,[{formId:F_10.formId},{analysisUnit:'hijos', position:n, formId:F_F_Hijos.formId}],n):null])
                )).concat([
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Antic.formId,analysisUnitAnniosPersonas,annio,edad)]),
                    html.td({},[createImgForOpenOrCreateForm(formManager,F_Disc.formId,analysisUnitAnniosPersonas,annio,edad)]),
                ])).create()
            );
            annio++;
            edad++;
        }
        bloqueTablaDiv.appendChild(tablaResumen);
        //row final
        tablaResumen.appendChild(
            html.tr({},[
                html.td({},'FIN'),
                html.td(),
                html.td({id:F_Lug_R.formId+'-ready'},[createReadyOrEndImage(formManager,F_Lug_R.formId)]),
                html.td({id:F_Viv_P.formId+'-ready'},[createReadyOrEndImage(formManager,F_Viv_P.formId)]),
                html.td({id:F_Edu.formId+'-ready'},[createReadyOrEndImage(formManager,F_Edu.formId)]),
                html.td({id:F_Mer_T.formId+'-ready'},[createReadyOrEndImage(formManager,F_Mer_T.formId)]),
                html.td({id:F_Tra_NR.formId+'-ready'},[createReadyOrEndImage(formManager,F_Tra_NR.formId)]),
                html.td({id:F_Fam_O.formId+'-ready'},[createReadyOrEndImage(formManager,F_Fam_O.formId)]),
            ].concat(bestGlobals.serie(1,cantCon).map(n=>
                html.td({id:F_T_Cony.formId+'-'+n+'-ready'},[createReadyOrEndImage(formManager,F_T_Cony.formId,n)])
            )).concat([
                html.td({id:F_Fam_P.formId+'-ready'},[createReadyOrEndImage(formManager,F_Fam_P.formId)])
            ]).concat(bestGlobals.serie(1,cantHijos).map(n=>
                html.td({id:F_H_Hijos.formId+'-'+n+'-ready'},[createReadyOrEndImage(formManager,F_H_Hijos.formId,n)])
            )).concat([
                html.td({id:F_Antic.formId+'-ready'},[createReadyOrEndImage(formManager,F_Antic.formId)]),
                html.td({id:F_Disc.formId+'-ready'},[createReadyOrEndImage(formManager,F_Disc.formId)])
            ])).create()
        );
    }
    FIRST_TIME_LOADED=false;
}

formStructure.SurveyManager.prototype.saveSurvey = function saveSurvey(){
    var self = this;
    return Promise.resolve().then(function(){
        localStorage.setItem(
            self.surveyMetadata.operative +'_survey_'+self.surveyId, 
            JSON.stringify(self.surveyData)
        );
        myOwn.ajax.caso_guardar({
            operativo:self.surveyMetadata.operative, 
            id_caso:self.surveyId, 
            datos_caso: self.surveyData
        });
    });
}

/*formStructure.FormManager.prototype.validateDepot = function validateDepot(){
    if(!this.variablesAdaptadas){
        if(this.variables.r8){
            this.variables.r8.opciones["2"].salto='r10_1';
        }
        [
            {variable:'o2_esp'   , sub:'o2'   , valor:9 },
            {variable:'o3_esp'   , sub:'o3_5' , valor:1 },
            {variable:'o5_esp'   , sub:'o5'   , valor:5 },
            {variable:'p9_esp'   , sub:'p9'   , valor:4 },
            {variable:'r4_esp'   , sub:'r4'   , valor:7 },
            {variable:'r7_esp'   , sub:'r7'   , valor:5 },
            {variable:'r9_esp'   , sub:'r9_6' , valor:1 },
            {variable:'r10_esp'  , sub:'r10_5', valor:1 },
            {variable:'r11_esp'  , sub:'r11_6', valor:1 },
            {variable:'r11_esp'  , sub:'r11_6', valor:1 },
        ].forEach(function({variable, sub, valor}){
            if(variable in this.variables){
                this.variables[variable].subordinadaVar=sub
                this.variables[variable].subordinadaValor=valor
            }
        },this)
        this.variablesAdaptadas=true;
    }
    savesClientEder.validateDepot.call(this);
}*/


/*formStructure.FormManager.prototype.completeCalculatedVars = function completeCalculatedVars(){
    var fm:formStructure.FormManager=this;
    var row=fm.formData;
    var controls=fm.controls;
    var calculatedVars:string[]=[];
    if(fm.formId=='F:F2'){
        row.p0 = fm.iPosition;
        calculatedVars = [ 'p0' ];
        if(fm.iPosition == 1){
            row.p1 = 1;
            calculatedVars.push('p1');
        }
    }
    calculatedVars.forEach(function(varName){
        this.controls[varName].setTypedValue(row[varName]);
    },this)
}*/

myOwn.clientSides.generarRelevamiento={
    update:function(depot:myOwn.Depot, fieldName:string){
    },
    prepare:function(depot:myOwn.Depot, fieldName:string){
        var my=myOwn;
        let td=depot.rowControls[fieldName];
        let boton = html.button('generar').create();
        td.buttonGenerar=boton;
        td.innerHTML="";
        td.appendChild(boton);
        boton.onclick=async function(){
            boton.style.title='generando formularios del recorrido '+depot.row.recorrido
            boton.textContent='generando'
            try{
                await my.ajax.generar_formularios({
                    recorrido:depot.row.recorrido
                });
                boton.textContent='ok';
                setTimeout(function(){
                    boton.textContent='generar';
                },3000);
            }catch(err){
                boton.textContent='error'
                boton.style.title=err.message
                throw err;
            }
        }
    }
}

formStructure.globalSaltosABotones.o4={
    1:'boton-nuevo-F2'
}

formStructure.globalSaltosABotones.o5={
    siempre:'devolver-bottom-button'
}

formStructure.globalSaltosABotones.obs={
    siempre:'devolver-bottom-button'
}

formStructure.globalSaltosABotones.p9={
    1:'volver-a-F1-bottom-from-F:F2',
    2:'volver-a-F1-bottom-from-F:F2',
    3:'volver-a-F1-bottom-from-F:F2',
    88:'volver-a-F1-bottom-from-F:F2',
    99:'volver-a-F1-bottom-from-F:F2',
    777:'volver-a-F1-bottom-from-F:F2'
}

formStructure.globalSaltosABotones.r11_6={
    2:'volver-a-F1-bottom-from-F:F3',
    88:'volver-a-F1-bottom-from-F:F3',
    99:'volver-a-F1-bottom-from-F:F3',
    777:'volver-a-F1-bottom-from-F:F3'
}

myOwn.wScreens.ingresarFormulario = async function(addrParams:myOwn.AddrParams){
    let my=myOwn;
    let layout = document.getElementById('main_layout');
    layout.innerHTML="";
    let casoAnterior=sessionStorage.getItem('surveyId');
    let resultDiv=html.div({id:'result-div'}).create();
    var consistirFun=async function consistirFun(id_caso){
        /*resultDiv.textContent='consistiendo...';
        my.ajax.consistir_encuesta({
            operativo: my.config.config.operativo,
            id_caso: id_caso
        }).then(function(result){
            resultDiv.textContent='abriendo '+result+' consistencias.';
            my.tableGrid('inconsistencias',resultDiv,{fixedFields:[{fieldName:'operativo', value:my.config.config.operativo},{fieldName:'id_caso', value:id_caso}]});
        })*/
    }
    if(addrParams.consistir){
        consistirFun(addrParams.consistir);
    }
    function lineaCaso(suf_id:string, conAnterior:boolean=false, casoAnterior:string=null){
        let id='id_caso_'+suf_id;
        let inputIdCaso=html.td({
            id, 
            "typed-controls-direct-input":true, 
            contenteditable:true, 
            "type-align":"left", 
            style:"min-width: 50px; background-color: white;"
        }).create();
        TypedControls.adaptElement(inputIdCaso,{typeName:'integer'});
        let buttonCargarCaso=html.button("cargar").create();
        let buttonConsistir=html.button("consistir").create();
        if(conAnterior){
            if(casoAnterior==null){
                return null;
            }
            inputIdCaso.setTypedValue(Number(casoAnterior));
            inputIdCaso.disable(true);
            inputIdCaso.onclick=function(){
                cargarFun(inputIdCaso.getTypedValue());
            }
            inputIdCaso.style.cursor='pointer';
        }
        var cargarFun=async function cargarFun(idCaso:string){
            resultDiv.textContent='leyendo...'
            let result = await my.ajax.caso_traer({operativo:my.config.config.operativo, id_caso:idCaso})
            var opts = {buttons:{guardar:true,devolver:true}};
            myOwn.wScreens.proc.result.goToEnc(result, resultDiv, opts)
        }
        inputIdCaso.addEventListener('keypress',function(event){
            if(inputIdCaso.getTypedValue()){
                var tecla = event.which;
                if(tecla==13 && !event.shiftKey && !event.ctrlKey && !event.altKey){
                    cargarFun(inputIdCaso.getTypedValue());
                }
            }
        },false);
        buttonCargarCaso.onclick=function(){
            cargarFun(inputIdCaso.getTypedValue());
        }
        buttonConsistir.onclick= function(){
            var id_caso=inputIdCaso.getTypedValue();
            consistirFun(id_caso);
        }
        return html.tr([
            html.td([html.label({"for":id}),'caso']),
            inputIdCaso,
            conAnterior?html.td({colspan:2},'fue el anterior'):html.td([buttonCargarCaso]),
            conAnterior?null:html.td([buttonConsistir])
        ])
    }
    let content = html.table([
        html.tr([
            html.td({colspan:3},"cargar formularios de relevamiento")
        ]),
        lineaCaso('este'),
        casoAnterior?lineaCaso('ant',true,casoAnterior):null
    ]).create();
    layout.appendChild(content);
    layout.appendChild(resultDiv);
}

myOwn.clientSides.verCaso={
    update: false,
    prepare: function(depot, fieldName){
        var boton = html.button('ver').create();
        depot.rowControls[fieldName].appendChild(boton);
        boton.addEventListener('click', function(){
            my.ajax.caso_traer({operativo:my.config.config.operativo, id_caso:depot.row.id_caso}).then(function(row){
                var div = document.getElementById('main_layout');
                var opts = {buttons:{guardar:true,devolver:true}};
                myOwn.wScreens.proc.result.goToEnc(row, div, opts);
            });
        });
    }
};

myOwn.clientSides.correrConsistencias={
    update:function(depot:myOwn.Depot, fieldName:string){
    },
    prepare:function(depot:myOwn.Depot, fieldName:string){
        var my=myOwn;
        let td=depot.rowControls[fieldName];
        let boton = html.button('consistir').create();
        td.buttonConsistir=boton;
        td.innerHTML="";
        td.appendChild(boton);
        boton.onclick=async function(){
            boton.style.title='consistiendo.... '+depot.row.recorrido
            boton.textContent='00:00';
            var empezo = bestGlobals.datetime.now();
            var actualizador=setInterval(function(){
                var ahora = bestGlobals.datetime.now();
                var demora =ahora.sub(empezo); /* falta definir función sub en best-globals --ahora.sub(empezo); */
                boton.textContent=demora.toHms().replace(/^00:/,'');
            },1000)
            //await bestGlobals.sleep(5000);
            try{
                await my.ajax.consistir_encuesta({
                    operativo: my.config.config.operativo,
                    id_caso: depot.row.id_caso
                });
                clearInterval(actualizador);
                boton.textContent='ok';
                setTimeout(function(){
                    boton.textContent='consistir';
                },3000);
            }catch(err){
                clearInterval(actualizador);
                boton.textContent='error'
                boton.style.title=err.message
                throw err;
            }
        }
        if (depot.row.consistido==null || depot.row.modificado >depot.row.consistido){
            boton.style.backgroundColor='#8CF'
        }
    }
};    

myOwn.clientSides.cambiarEstados={
    update:function(depot:myOwn.Depot, fieldName:string){
        var my=myOwn;
        let td=depot.rowControls[fieldName];
        console.log('Valor td: ' + depot.rowControls[fieldName]);
        td.innerHTML="";
        likeAr(depot.row.cambio_estado).forEach(function(value){
            let boton = html.button(value).create();
            td.appendChild(boton);
            //funcionalidad es efectuar el cambio de estado. 
            boton.onclick=async function(){
                boton.style.title='cambiando...';
                try{
                    await my.ajax.actualizar_estado({
                        operativo: my.config.config.operativo,
                        id_caso:depot.row.id_caso,
                        estado_actual:depot.row.estado,
                        proximo_estado:value,
                    });
                    boton.textContent='ok';
                }catch(err){
                    boton.textContent='error'
                    boton.style.title=err.message
                    throw err;
                }
            }
        });
    },
    prepare:function(depot:myOwn.Depot, fieldName:string){
    }
};