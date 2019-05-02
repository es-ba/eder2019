"use strict";

import * as procesamiento from "procesamiento";
import {ProceduresEder} from "./procedures-eder";

import * as pg from "pg-promise-strict";
import * as miniTools from "mini-tools";
import * as fs from "fs-extra";

import * as yazl from "yazl";
import { NextFunction } from "express-serve-static-core";

import "./types-eder";
import {defConfig} from "./def-config"

import {tem} from "./table-tem";
import {hogares} from "./table-hogares";
import {personas} from "./table-personas";
import {conyuges} from "./table-conyuges";
import {hijos} from "./table-hijos";
import {visitas_hogar} from "./table-visitas_hogar";
import {visitas_personas} from "./table-visitas_personas";
import {annios_personas} from "./table-annios_personas";
import {annios_conyuges} from "./table-annios_conyuges";
import {annios_hijos} from "./table-annios_hijos";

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
        var be=this;
        /*var procedimientoAReemplazar=["caso_guardar","caso_traer"];
        be.allProcedures = be.allProcedures.filter(function(procedure:any){
            return !procedimientoAReemplazar.includes(procedure.action);
        }).concat(ProceduresEder);*/
    }

    async controlLoggedOrTokenDevolverRecorrido(req:Request):Promise<number>{
        console.log('control');
        console.log('req.user',req.user)
        console.log('req.session.recorrido',(req.session||{}).recorrido,req.session);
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
        let be=this;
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
        /*return be.inTransaction(null,function(client:pg.Client){
            return Promise.all([
                client.query(`
                    SELECT jsonb_object_agg(r.rol,jsonb_build_object('superuser',r.superuser,'puede',(
                          SELECT jsonb_object_agg(rp.permiso,(
                                SELECT jsonb_object_agg(rpa.accion,rpa.habilitado)
                                  FROM roles_permisos rpa
                                  WHERE rpa.rol=rp.rol AND rpa.permiso=rp.permiso
                            ))
                            FROM roles_permisos rp
                            WHERE rp.rol=r.rol
                      )))
                      FROM roles r
                `).fetchUniqueValue(),
                client.query(`
                    SELECT jsonb_object_agg(r.rol,jsonb_build_object('superuser',r.superuser,'puede',(
                          SELECT jsonb_object_agg(rp.permiso,(
                                SELECT jsonb_object_agg(rpa.accion,rpa.habilitado)
                                  FROM roles_permisos rpa
                                  WHERE rpa.rol=rp.rol AND rpa.permiso=rp.permiso AND rpa.habilitado
                            ))
                            FROM roles_permisos rp
                            WHERE rp.rol=r.rol AND rp.habilitado
                      )))
                      FROM roles r
                `).fetchUniqueValue(),
                client.query(`
                    SELECT jsonb_object_agg(permiso,(
                        SELECT jsonb_object_agg(accion,true)
                          FROM permisos pa
                          WHERE pa.permiso=p.permiso
                      ))
                      FROM permisos p
                `).fetchUniqueValue()
            ]).then(function(results){
                be.permisosRol=results[0].value;
                be.permisosRolSoloTrue=results[1].value;
                be.permisosSuperuser=results[2].value;
                console.dir(be.permisosRolSoloTrue,{depth:9});
                console.dir(be.permisosSuperuser,{depth:9});
            });
        });*/
    }
    configStaticConfig(){
        super.configStaticConfig();
        this.setStaticConfig(defConfig);
    }
    clientIncludes(req:Request, hideBEPlusInclusions:boolean){
        var be = this;
        return super.clientIncludes(req, hideBEPlusInclusions).concat([
            {type:'js' , src:'client/client.js' },
            {type:'css', file:'serie-tiempo.css'},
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
    getMenu(){
        let menu:MenuDefinition = {menu:[
            /*{menuType:'menu', name:'ingresar', menuContent:[
                {menuType:'table'             , name:'supervision'        , label:'supervisión'              },
                {menuType:'ingresarFormulario', name:'cargar_enc'         , label:'relevamiento'             },
                // {menuType:'table'             , name:'hoja_ruta_paradores', label:'hoja de ruta de paradores'},
            ]},
            {menuType:'menu', name:'procesar', menuContent:[
                {menuType:'table', name:'variables'    },
                {menuType:'table', name:'consistencias'},
                {menuType:'table', name:'inconsistencias'},
                {menuType:'table', name:'tabla_datos'  },
                {menuType:'table', name:'diccionario'  , label:'diccionarios' },
                // {menuType:'proc' , name:'gen_varcal'   , label:'regenerar', proc:'calculadas_generar'},
            ]},*/
            //{menuType:'mapa', name:'mapa'},
            {menuType:'menu', name:'configurar', menuContent:[
                /*{menuType:'menu', name:'carto', label:'recorridos y cartografía', menuContent:[
                    {menuType:'table', name:'comunas'},
                    {menuType:'table', name:'barrios'},
                    {menuType:'table', name:'recorridos'},
                    {menuType:'table', name:'recorridos_barrios'},
                    {menuType:'table', name:'tipos_recorrido'},
                    {menuType:'table', name:'lugares'},
                    {menuType:'table', name:'tipos_lugar'},
                    {menuType:'table', name:'parametros'},
                ]},*/
                {menuType:'menu', name:'metadatos', menuContent:[
                    {menuType:'menu', name:'encuestas de prueba', menuContent:[
                        {menuType:'proc', name:'caso_traer', proc:'caso_traer', label:'traer caso'  },
                        {menuType:'proc', name:'caso_nuevo' , proc:'caso_nuevo' , label:'nuevo caso'   },
                    ]},
                    {menuType:'table', name:'operativos'},
                    {menuType:'proc', name:'tabledef_generate', proc:'tabledef_generate', label:'generar tablas'  },
                    {menuType:'table', name:'formularios' , table:'casilleros_principales'},
                    {menuType:'table', name:'plano'       , table:'casilleros'},
                    {menuType:'table', name:'tipoc'       , label:'tipos de celdas'},
                    {menuType:'table', name:'tipoc_tipoc' , label:'inclusiones de celdas'},
                ]},
            ]},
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
            tem,
            hogares,
            personas,
            conyuges,
            hijos,
            visitas_hogar,
            visitas_personas,
            annios_personas,
            annios_conyuges,
            annios_hijos
        }
    }
  }
}