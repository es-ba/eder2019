import * as formStructure from "rel-enc/dist/client/form-structure";
import {html} from "js-to-html";
import * as myOwn from "myOwn";
import * as TypedControls from "typed-controls";
import * as bestGlobals from "best-globals";
import * as likeAr from "like-ar";

var FIRST_TIME_LOADED=true;

//encabezados

function arrayFlat<T>(arrays:T[][]):T[]{
    return [].concat.apply([], arrays);
}

const dataColumn:{
    [key:string]:{
        head:{formId:string, primerEdad:number, iconFileName:string, soloSi?:string},
        detail:{formId:string, annio:string, edad:string, casilleroForIcon:string|null, instruccion?:string},
        repite: (row: any) => number
        unidad_analisis:string

    }
}={
    F2      :{head:{
                formId:'F:F2' ,primerEdad:1 , iconFileName:'01_residencia.png'     , soloSi:'2_2'
            },detail:{
                formId:"F:F2det" ,annio:'annio' , edad:'edad' , casilleroForIcon:'2_3', instruccion:'Indique cada vez que cambió el lugar de residencia (que haya durado al menos un año)'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F3      :{head:{
                formId:'F:F3' ,primerEdad:0 , iconFileName:'02_vivienda.png'       , soloSi:'3_1'
            },detail:{
                formId:"F:F3det" ,annio:'annio' , edad:'edad' , casilleroForIcon:null, instruccion:'Indique cada vez que se mudó de vivienda'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F4      :{head:{
                formId:'F:F4' ,primerEdad:0 , iconFileName:'03_educacion.png'      , soloSi:'4_1'
            },detail:{
                formId:"F:F4det" ,annio:'annio' , edad:'edad' , casilleroForIcon:'4_2'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F5      :{head:{
                formId:'F:F5' ,primerEdad:10, iconFileName:'04_trabajo.png'        , soloSi:'5_1'
            },detail:{
                formId:"F:F5det" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2A   :{head:{
                formId:'F:F6_2A' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'
            },detail:{
                formId:"F:F6_2Adet" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2B   :{head:{
                formId:'F:F6_2B' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'
            },detail:{
                formId:"F:F6_2Bdet" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2C   :{head:{
                formId:'F:F6_2C' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'
            },detail:{
                formId:"F:F6_2Cdet" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2D   :{head:{
                formId:'F:F6_2D' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'
            },detail:{
                formId:"F:F6_2Ddet" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2E   :{head:{
                formId:'F:F6_2E' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'
            },detail:{
                formId:"F:F6_2Edet" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_3    :{head:{
                formId:'F:F6_3' ,primerEdad:10, iconFileName:'05_trabajo_no_remu.png', soloSi:'6_1'
            },detail:{
                formId:"F:F6_3det" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },   
    F7      :{head:{
                formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'
            },detail:{
                formId:"F:F7det" ,annio:'annio' , edad:'edad' , casilleroForIcon:null
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
/*            
    F7_3     :{head:{
                formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'
            },detail:{
                formId:"F:F7det" ,annio:'7a' , edad:'7b' , casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_4     :{head:{
                formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'
            },detail:{
                formId:"F:F7det" ,annio:'7a' , edad:'7b' , casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_5     :{head:{
                formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'
            },detail:{
                formId:"F:F7det" ,annio:'7a' , edad:'7b' , casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_6     :{head:{
                formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'
            },detail:{
                formId:"F:F7det" ,annio:'7a' , edad:'7b' , casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_7     :{head:{
                formId:'F:F7' ,primerEdad:0 , iconFileName:'06_familia_origen.png'
            },detail:{
                formId:"F:F7det" ,annio:'7a' , edad:'7b' , casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
*/
    F8      :{head:{
                formId:'F:F8' ,primerEdad:0 , iconFileName:'07_conyuge.png'
            },detail:{
                formId:"F:F8det" ,annio:'annio_c' , edad:'edad_c' , casilleroForIcon:''
            },repite: row=>row.conyuges.length || 1 ,
            unidad_analisis:'annios_conyuges',
            },
    F9      :{head:{
                formId:'F:F9' ,primerEdad:0 , iconFileName:'08_familia_politica.png'
            },detail:{
                formId:"F:F9det" ,annio:'annio' , edad:'edad' , casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F10     :{head:{
                formId:'F:F10',primerEdad:0 , iconFileName:'09_hijos.png'
            },detail:{
                formId:"F:F10det",annio:'annio_h' , edad:'edad_h', casilleroForIcon:''
            },repite: row=>row.hijos.length || 1,
            unidad_analisis:'annios_hijos',
            },
    F11     :{head:{
                formId:'F:F11',primerEdad:0 , iconFileName:'10_anticonceptivos.png'
            },detail:{
                formId:"F:F11det",annio:'annio' , edad:'edad', casilleroForIcon:'11_1'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12     :{head:{
                formId:'F:F12',primerEdad:0 , iconFileName:'11_discapacidad.png'
            },detail:{
                formId:"F:F12det",annio:'annio' , edad:'edad', casilleroForIcon:''
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
};

const IMAGE_SIZE = "60";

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
function getCasillerosVarnamesForAnnioAndEdad(formId:string){
    var detail = likeAr(dataColumn).map(columnDef=>
        columnDef.detail
    ).array().find(detail=>
        detail.formId == formId
    );
    if(detail){
        var varnameAnnio=detail.annio;
        var varnameEdad=detail.edad;
    }else{
        throw new Error('el id de formulario no existe')
    }
    return {varnameAnnio, varnameEdad}
}

function loadFormFor(formManager:formStructure.FormManager, formId:string ,analysisUnit:string, annio:number, edad:number, callerElement:HTMLElement, stack?:{analysisUnit?:string, position?:number, formId:string}[]):number|undefined{
    var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formId)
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
        case dataColumn.F2.detail.formId: {
            var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], dataColumn.F2.detail.casilleroForIcon,infoCasilleroForFormId);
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
        case dataColumn.F3.detail.formId: {
            return path+='02_mudanza.png';
        }
        case dataColumn.F4.detail.formId: {
            var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], dataColumn.F4.detail.casilleroForIcon,infoCasilleroForFormId);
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
        case dataColumn.F5.detail.formId: {
            return path+='04_cambio_trabajo.png';
        }
        /*case dataColumn.F6.detail.formId: {
            return path+= '01_residencia.png';
            var incompleto=true;
            /*var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], dataColumn.F6.detail.casilleroForIcon,infoCasilleroForFormId);
                if(respuesta){
                    incompleto=false;
                    switch(casilleroId){
                        case '6_2A': {
                            return path+= '05_discapacitado.png';
                        }
                        case '6_2B': 
                        case '6_2C': {
                            return path+= '05_niños.png';
                        }
                        case '6_2D': {
                            return path+= '05_adultos.png';
                        }
                        case '6_2E': {
                            return path+= '05_adultos_mayores.png';
                        }
                        case '6_3': {
                            return path+= '05_tareas_domesticas.png';
                        }
                    }
                }
            });
            if(incompleto){
                return path+= 'inc.png';
            }*/
        case dataColumn.F7.detail.formId: {
            return path+= '01_residencia.png';
        }
        case dataColumn.F8.detail.formId: {
            return path+= '01_residencia.png';
        }
        case dataColumn.F9.detail.formId: {
            return path+= '01_residencia.png';
        }
        case dataColumn.F10.detail.formId: {
            return path+= '01_residencia.png';
        }
        case dataColumn.F11.detail.formId: {
            var respuesta = getRespuesta(formManager, formManager.formData[analysisUnit][index], dataColumn.F11.detail.casilleroForIcon,infoCasilleroForFormId);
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
        case dataColumn.F12.detail.formId: {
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
        var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formId)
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
                /*if(analysisUnit!='annios_personas'){
                    if(!TODAVIA_NO_MULTIPLE[formId][colIndex-1]){
                        TODAVIA_NO_MULTIPLE[formId][colIndex-1]=[];
                    }
                    TODAVIA_NO_MULTIPLE[formId][colIndex-1].push(img);
                }else{
                    TODAVIA_NO[formId].push(img);
                }*/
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
        surveyManager.columnaFormId='F:F2det';
        surveyManager.columnaAIluminar=3;
        surveyManager.iluminarEncabezados=true;
    }
    var queElemento=surveyManager.iluminarEncabezados?'th':'td';
    styleElement.textContent='table#serie-tiempo tr '+queElemento+':nth-child('+surveyManager.columnaAIluminar+') { background-color: #FFF }';
    var div=formManager.elements['tabla-annio-edad'].children[0]
    if(surveyManager.iluminarEncabezados){
        div.textContent='EDER'
    }else{
        var detail = likeAr(dataColumn).map(columnDef=>
            columnDef.detail
        ).array().find(detail=>
            detail.formId == surveyManager.columnaFormId
        );
        div.textContent=detail.instruccion||formManager.surveyManager.headerName;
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
            var parentTd=document.getElementById(formId+(index?('-'+index):'')+'-ready') as HTMLTableDataCellElement;
            parentTd.appendChild(img);
            /*if(index){
                TODAVIA_NO_MULTIPLE[formId][index-1].forEach(function(todaviaNoImg:HTMLImageElement){
                    todaviaNoImg.src=my.path.img+'00_relleno.png';
                })
            }else{
                TODAVIA_NO[formId].forEach(function(todaviaNoImg:HTMLImageElement){
                    todaviaNoImg.src=my.path.img+'00_relleno.png';
                })
            }*/
            formManager.surveyManager.columnaAIluminar = parentTd.cellIndex+2;
            formManager.surveyManager.columnaFormId = formId;
            formManager.surveyManager.iluminarEncabezados = true;
            colorearColumna(formManager);
        }
    }
    return readyOrEndImg;
}
function ocultarBotonera(formManager:formStructure.FormManager){
    var formsToHide = likeAr(dataColumn).map(columnDef=>
        columnDef.head.formId
    ).array().concat('F:RETRO');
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
function asegurarRenglon(formManager:formStructure.FormManager, lista:any[], unidadAnalisis:string, annio:number, edad:number, formId){
    var row = lista[edad]||formManager.createAndAddAnalysisUnit(unidadAnalisis);
    var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formId)
    row[varnameAnnio]=annio;
    row[varnameEdad]=edad;
}
formStructure.SurveyManager.performCustomActionForLoadedFormManager = function performCustomActionForNewFormManager(formManager:formStructure.FormManager){
    console.log("myForm:", formManager)
    if(formManager.formId=='F:RETRO'){
        var formData=formManager.formData;
        var bloqueTablaDiv:HTMLDivElement = formManager.elementsByIdCasillero['tabla-annio-edad']
        if(!formData.eder1_1annio || !formManager.formData.eder1_1mes){
            bloqueTablaDiv.appendChild(html.h1("falta el año y/o el mes").create());
        }else{
            var annioInicial=formData.eder1_1annio;
            var annioActual=bestGlobals.datetime.now().parts.year;
            var hastaEdad=annioActual-annioInicial+1;
            bestGlobals.serie(0,hastaEdad).forEach(edad=>{
                var edad=edad;
                var annio = annioInicial+edad;
                asegurarRenglon(formManager, formData.annios_personas, 'annios_personas', annio, edad, dataColumn.F2.detail.formId)
                // TODO: recalcular conyuges e hijos si hubieran. 
                formData.conyuges.forEach(function(conyuge:any, position: number){
                    var stack=[{formId:dataColumn.F8.head.formId}, {analysisUnit:'conyuges', position:position+1, formId:'F:F-Cony'}];
                    var formManagerForConyuges = getFormManagerForStack(formManager,dataColumn.F8.detail.formId,stack);
                    asegurarRenglon(formManagerForConyuges, conyuge.annios_conyuges, 'annios_conyuges', annio, edad,dataColumn.F8.detail.formId);
                });
                formData.hijos.forEach(function(hijo:any, position: number){
                    var stack=[{formId:dataColumn.F10.head.formId}, {analysisUnit:'hijos', position:position+1, formId:'F:F-Hijo'}];
                    var formManagerForHijos = getFormManagerForStack(formManager,dataColumn.F10.detail.formId,stack);
                    asegurarRenglon(formManagerForHijos, hijo.annios_hijos, 'annios_hijos', annio, edad,dataColumn.F10.detail.formId);
                });
            })
            // DESPLIEGUE
            var tablaResumen = html.table({id:'serie-tiempo'},[
                html.tr({},[
                    html.th('año'),
                    html.th('edad'),
                ].concat(
                    arrayFlat(likeAr(dataColumn).map(columnDef=>
                        bestGlobals.serie(1,columnDef.repite(formData)).map(numero=>
                            html.th([createImgForLoadHeaderForm(formManager,columnDef.head.formId,columnDef.head.iconFileName)])
                        )
                    ).array())
                ))
            ]).create();
            bestGlobals.serie(0,hastaEdad).forEach(edad=>{
                var annio = annioInicial+edad;
                tablaResumen.appendChild(
                    html.tr({},[
                        html.td(annio.toString()),
                        html.td(edad.toString()),
                    ].concat(
                        arrayFlat(likeAr(dataColumn).map(columnDef=>
                            bestGlobals.serie(1,columnDef.repite(formData)).map(n=>{
                                var unidadAnalisis=columnDef.unidad_analisis;
                                if(unidadAnalisis=='annios_personas'){
                                    return html.td([createImgForOpenOrCreateForm(formManager,columnDef.detail.formId,columnDef.unidad_analisis,annio,edad)])
                                }else{
                                    if(unidadAnalisis=='annios_conyuges' && formData.conyuges.length){
                                        var stack=[{formId:dataColumn.F8.head.formId}, {analysisUnit:'conyuges', position:n, formId:'F:F-Cony'}];
                                        return html.td([createImgForOpenOrCreateForm(formManager,dataColumn.F8.detail.formId,columnDef.unidad_analisis,annio,edad,stack,n)])
                                    }else if(unidadAnalisis=='annios_hijos' && formData.hijos.length){
                                        var stack=[{formId:dataColumn.F10.head.formId}, {analysisUnit:'hijos', position:n, formId:'F:F-Hijo'}];
                                        return html.td([createImgForOpenOrCreateForm(formManager,dataColumn.F10.detail.formId,columnDef.unidad_analisis,annio,edad,stack,n)])
                                    }else{
                                        return html.td();
                                    }
                                }
                            })
                        ).array())
                    )).create()
                );
                bloqueTablaDiv.appendChild(tablaResumen);
                        /*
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
                );*/
            });
            //row final
            tablaResumen.appendChild(
                html.tr({},[
                    html.td({},'FIN'),
                    html.td(),
                ].concat(
                    arrayFlat(likeAr(dataColumn).map(columnDef=>
                        bestGlobals.serie(1,columnDef.repite(formData)).map(n=>{
                            var unidadAnalisis=columnDef.unidad_analisis;
                            if(unidadAnalisis=='annios_personas'){
                                return html.td({id:columnDef.detail.formId+'-ready'},[createReadyOrEndImage(formManager,columnDef.detail.formId)]);
                            }else{
                                if(unidadAnalisis=='annios_conyuges' && formData.conyuges.length){
                                    return html.td({id:dataColumn.F8.detail.formId+'-'+n+'-ready'},[createReadyOrEndImage(formManager,dataColumn.F8.detail.formId,n)])
                                }else if(unidadAnalisis=='annios_hijos' && formData.hijos.length){
                                    return html.td({id:dataColumn.F10.detail.formId+'-'+n+'-ready'},[createReadyOrEndImage(formManager,dataColumn.F10.detail.formId,n)])
                                }else{
                                    return html.td();
                                }
                            }
                        })
                    ).array())
                )).create()
            );
            FIRST_TIME_LOADED=false;
        }
    }
    ocultarBotonera(formManager)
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