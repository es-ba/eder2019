"use strict";

import * as procesamiento from "procesamiento";
import {ProceduresEder} from "./procedures-eder";

import { NextFunction } from "express-serve-static-core";

import "./types-eder";
import {defConfig} from "./def-config"

import {cohortes} from "./table-cohortes";
import {sexo} from "./table-sexo";
import {zonas} from "./table-zonas";
import {cuotas} from "./table-cuotas";
import {comunas} from "./table-comunas";
import {personal} from "./table-personal";
import {tipos_estados} from "./table-tipos_estados";
import {estados} from "./table-estados";
import {tem} from "./table-tem";
import {carga_tem} from "./table-carga_tem";
import {cargas} from "./table-cargas";
import {carga_fechas} from "./table-carga_fechas";
import {tem_estados} from "./table-tem_estados";
import {lotes} from "./table-lotes";
import {semanas} from "./table-semanas";
import {tem_seleccionable} from "./table-tem_seleccionable";
import {hogares} from "./table-hogares";
import {personas} from "./table-personas";
import {personas_aux} from "./table-personas_aux";
import {conyuges} from "./table-conyuges";
import {hijos} from "./table-hijos";
import {visitas_hogar} from "./table-visitas_hogar";
import {visitas_personas} from "./table-visitas_personas";
import {annios_personas} from "./table-annios_personas";
import {annios_personas_aux} from "./table-annios_personas_aux";
import {annios_conyuges} from "./table-annios_conyuges";
import {annios_hijos} from "./table-annios_hijos";
import {roles} from "./table-roles";
import {personal_rol} from "./table-personal_rol";
import {formularios_backup} from "./table-formularios_backup";
import {rama} from "./table-rama";
import {ocupacion} from "./table-ocupacion";
import {rama_ocupacion_padre} from "./table-rama_ocupacion_padre";
import {rama_ocupacion_madre} from "./table-rama_ocupacion_madre";
import {rama_ocupacion_persona} from "./table-rama_ocupacion_persona";
import { TableContext, Request, Response, pgWhiteList } from "procesamiento";

interface Context extends procesamiento.Context{
  puede:object
  superuser?:true
}

type MenuInfoMapa = {
  menuType:'mapa'
} & procesamiento.MenuInfoBase;

type MenuInfo = procesamiento.MenuInfo | MenuInfoMapa 
     | {menuType:'ingresarFormulario', label?:string, name:string} | {menuType:'menu', label?:string, name:string, menuContent:MenuInfo[]};
type MenuDefinition = {menu:MenuInfo[]}

export type Constructor<T> = new(...args: any[]) => T;
export function emergeAppEder<T extends Constructor<procesamiento.AppProcesamientoType>>(Base:T){
  return class AppEder extends Base{
    constructor(...args:any[]){ 
        super(args); 
        pgWhiteList.push('to_number');
    }

    async controlLoggedOrTokenDevolverRecorrido(req:Request):Promise<number>{
        // console.log('control');
        // console.log('req.user',req.user)
        // console.log('req.session.recorrido',(req.session||{}).recorrido,req.session);
        if(!req.user && (!req.session || !req.session.recorrido)){
            var err=new Error("Unauthorized");
            err.code=401;
            throw err;
        }
        if(req.session && req.session.recorrido){
            return Number(req.session.recorrido);
        }
        return Number(req.query.recorrido);
    }
    addSchrödingerServices(mainApp:procesamiento.Express, baseUrl:string){
        super.addSchrödingerServices(mainApp, baseUrl);
        mainApp.use(function(req:Request,res:Response, next:NextFunction){
            if(req.session && !req.session.install){
                req.session.install=Math.random().toString().replace('.','');
            }
            next();
        })
    }
    addLoggedServices(){
        var be = this;
        super.addLoggedServices();
    }
    postConfig(){
        super.postConfig();
        var be=this;
    }
    configStaticConfig(){
        super.configStaticConfig();
        this.setStaticConfig(defConfig);
    }
    clientIncludes(req:Request, hideBEPlusInclusions:OptsClientPage){
        var be = this;
        return super.clientIncludes(req, hideBEPlusInclusions).concat([
            {type:'js' , src:'client/client.js' },
            {type:'css', file:'serie-tiempo.css'},
            {type:'css', file:'eder.css'},
        ])
    }
    getContext(req:Request):Context{
        return super.getContext(req);
        /*var be = this;
        var fatherContext = super.getContext(req);
        if(fatherContext.user){
            if(be.permisosRol[req.user.rol].superuser){
                return {superuser:true, puede: be.permisosSuperuser, ...fatherContext}
            }else{
                return {puede: be.permisosRol[req.user.rol].puede, ...fatherContext}
            }
        }
        return {puede:{}, ...fatherContext};*/
    }
    
    //TODO: ojo falta reemplazar el caso_traer_o_guardar.... que está sobre-escrito en procedures-eder
    async getProcedures(){
        var procedimientoAReemplazar=["caso_guardar","caso_traer"];
        var parentProc = await super.getProcedures();
        parentProc = parentProc.filter((procedure:any) => !procedimientoAReemplazar.includes(procedure.action));
        return parentProc.concat(ProceduresEder);
    }

    getMenu(){
        let menu:MenuDefinition = {menu:[
            {menuType:'hdr', name:'hoja_de_ruta', showInOfflineMode: true},
            {menuType:'menu', name:'recepcion', label:'recepción' ,menuContent:[
                {menuType:'carga_recepcionista', name:'cargar'},
                {menuType:'asignacion_recepcion', name:'asignacion', label:'asignación'},
                {menuType:'acceso_encuestador', name:'encuestador'},
                {menuType:'table', name:'recepcion', label:'recepción', table:'carga_fechas'},
            ]},
            {menuType:'menu', name:'procesar', menuContent:[
                {menuType:'table', name:'variables'      },
                {menuType:'table', name:'consistencias'  },
                {menuType:'table', name:'inconsistencias'},
                {menuType:'table', name:'tabla_datos'    },
                {menuType:'menu', name:'rama-ocupacion',menuContent:[
                    {menuType:'table', name:'rama_ocupacion_persona'},
                    {menuType:'table', name:'rama_ocupacion_padre'},
                    {menuType:'table', name:'rama_ocupacion_madre'},
                    {menuType:'table', name:'rama'},
                    {menuType:'table', name:'ocupacion'} ,
                ] },
                {menuType:'table', name:'diccionario'    },
            ]},
            //{menuType:'mapa', name:'mapa'},
            {menuType:'menu', name:'configurar', menuContent:[
                {menuType:'menu', name:'muestra', label:'muestra', menuContent:[
                    {menuType:'table', name:'tem', label: 'TEM'} ,
                    {menuType:'table', name:'cuotas'} ,
                    {menuType:'table', name:'personal'} ,
                    {menuType:'table', name:'comunas'} ,
                    {menuType:'table', name:'semanas'} ,
                    {menuType:'table', name:'lotes'} ,
                    {menuType:'menu', name:'referenciales', menuContent:[
                        {menuType:'table', name:'sexo'} ,
                        {menuType:'table', name:'zonas'} ,
                        {menuType:'table', name:'cohortes'} ,
                    ]} ,
                ]},
                {menuType:'menu', name:'metadatos', menuContent:[
                    {menuType:'menu', name:'encuestas de prueba', menuContent:[
                        {menuType:'proc', name:'caso_traer', proc:'caso_traer', label:'traer caso'  },
                        {menuType:'proc', name:'caso_nuevo' , proc:'caso_nuevo' , label:'nuevo caso'   },
                        {menuType:'proc', name:'caso_traer_o_crear' , proc:'caso_traer_o_crear' , label:'traer o crear caso'   },
                    ]},
                    {menuType:'table', name:'operativos'},
                    {menuType:'proc', name:'tabledef_generate', proc:'tabledef_generate', label:'generar tablas'  },
                    {menuType:'table', name:'formularios' , table:'casilleros_principales'},
                    {menuType:'table', name:'plano'       , table:'casilleros'},
                    {menuType:'table', name:'tipoc'       , label:'tipos de celdas'},
                    {menuType:'table', name:'tipoc_tipoc' , label:'inclusiones de celdas'},
                ]},
            ]},
            {menuType:'menu', name:'eliminacion', label:'eliminación', menuContent:[
                {menuType:'proc', name:'eliminar_conyuge',label:'eliminar conyuge', proc:'eliminar_conyuge'  },
                {menuType:'proc', name:'eliminar_hijo',label:'eliminar hijo', proc:'eliminar_hijo'},
                {menuType:'proc', name:'eliminar_persona',label:'eliminar persona', proc:'eliminar_persona'      },
                //{menuType:'proc', name:'eliminar_hogar', label:'eliminar hogar', proc:'eliminar_hogar'    },
                {menuType:'proc', name:'combinar_personas', proc:'combinar_personas'    },
                {menuType:'proc', name:'intercambiar_personas', proc:'intercambiar_personas' },
            ]},
            /* FALTA incluir permisos por roles
            -- esta opcion de menu es del coordinador de campo
            {menuType:'menu', name:'operaciones_especiales', label:'operaciones-especiales' ,menuContent:[
                {menuType:'limpiar_ipad', name:'limpiar_ipad'},
            ]},
            */
            /*{menuType:'menu', name:'materiales', menuContent:[
                {menuType:'table', name:'adjuntos'           },
                {menuType:'table', name:'categorias_adjuntos', label:'categorías'},
                {menuType:'table', name:'adjunto_categoria'  , label:'adjunto-categoría'},
            ]},*/
            /*{menuType:'menu', name:'usuarios', menuContent:[
                {menuType:'table', name:'usuarios'},
                {menuType:'table', name:'roles'},
                {menuType:'table', name:'permisos'},
                {menuType:'table', name:'roles_permisos'},
                {menuType:'table', name:'estados'},
                {menuType:'table', name:'estados_roles'},
            ]}*/
        ]}
        return <procesamiento.MenuDefinition>menu;
    }
    prepareGetTables(){
        var be=this;
        super.prepareGetTables();
        this.getTableDefinition={
            ...this.getTableDefinition,
            zonas,
            sexo,
            cohortes,
            cuotas,
            comunas,
            personal,
            tipos_estados,
            estados,
            tem,
            tem_estados,
            carga_tem,
            cargas,
            carga_fechas,
            lotes,
            semanas,
            tem_seleccionable,
            hogares,
            personas,
            personas_aux,
            conyuges,
            hijos,
            visitas_hogar,
            visitas_personas,
            annios_personas,
            annios_personas_aux,
            annios_conyuges,
            annios_hijos,
            roles,
            personal_rol,
            formularios_backup,
            rama,
            ocupacion,
            rama_ocupacion_padre,
            rama_ocupacion_madre,
            rama_ocupacion_persona
        }
        be.appendToTableDefinition('inconsistencias',function(tableDef, context){
            const rolHabilitadoEditarJustificacion = ['recepcionista', 'subcoordinador', 'coordinador'].includes(context.user.rol);
            var puede_editar_justificacion=rolHabilitadoEditarJustificacion||(<TableContext>context).forDump;
            tableDef.editable = true;
            tableDef.fields.splice(2,0,
                {name:'enc'  , typeName:'text'   , label:'caso'   , editable: false},
                {name:'hogar'    , typeName:'bigint', label:'hogar', editable: false},  
                {name:'p0'       , typeName:'bigint', label:'persona', editable: false},
                {name:'conyuge'  , typeName:'bigint', label:'conyuge', editable: false},    
                {name:'hijo'     , typeName:'bigint', label:'hijo', editable: false}, 
                {name:'visita'   , typeName:'bigint', label:'visita h', editable: false},   
                {name:'visita_p' , typeName:'bigint', label:'visita p', editable: false},     
                {name:'edad'     , typeName:'bigint', label:'annio p', editable: false}, 
                {name:'edad_c'   , typeName:'bigint', label:'annio c', editable: false},   
                {name:'edad_h'   , typeName:'bigint', label:'annio h', editable: false}   
            );
            // tableDef.editable=tableDef.editable || (<TableContext>context).puede.encuestas.justificar;
            
            tableDef.fields.forEach(function(field){
                if(field.name=='pk_integrada'){
                    field.visible=false;
                }
                if(puede_editar_justificacion && ['justificacion','autor_justificacion','observacion'].includes(field.name)){
                    field.editable=true; //=puede_editar_justificacion;
                    //(<TableContext>context).forDump //|| (<TableContext>context).puede.encuestas.justificar
                }
            })
        })
    };
    
  }
}