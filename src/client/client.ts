import * as formStructure from "rel-enc/dist/client/form-structure";
import {html} from "js-to-html";
import * as myOwn from "myOwn";
import * as TypedControls from "typed-controls";

var savesClientEder={
    validateDepot:formStructure.FormManager.prototype.validateDepot
}

openOrCreateForm(formManager:formStructure.FormManager, formId:string ,analysisUnit:string, annio:number, edad:number){

}

formStructure.SurveyManager.performCustomActionForLoadedFormManager = function performCustomActionForNewFormManager(formManager:formStructure.FormManager){
    console.log("myForm:", formManager)
    var bloqueTablaDiv:HTMLDivElement = formManager.elementsByIdCasillero['tabla-annio-edad'];
    if(bloqueTablaDiv){
        /*var div = html.div().create();
        bloqueTablaDiv.appendChild(div);
        var grid=my.tableGrid('usuarios',div,{});*/
        var tablaResumen = html.table({id:'serie-tiempo'},[
            html.tr({},[
                html.th('año'),
                html.th('edad'),
                html.th('res'),
                html.th('viv'),
                html.th('edu'),
                html.th('tra'),
                html.th('tnr'),
                html.th('fam'),
                html.th('con'),
                html.th('2'),
                html.th('pol'),
                html.th('hij'),
                html.th('2'),
                html.th('3'),
                html.th('ant'),
                html.th('dis'),
            ])
        ]).create();
        //poner año ingresado por el usuario
        var annio = 1986;
        var edad = 0;
        var toYear = bestGlobals.datetime.now().parts.year;
        while(annio<=toYear){
            tablaResumen.appendChild(
                html.tr({},[
                    html.td(annio.toString()),
                    html.td(edad.toString()),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                    html.td(),
                ]).create()
            );
            annio++;
            edad++;
        }
        bloqueTablaDiv.appendChild(tablaResumen);
    }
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