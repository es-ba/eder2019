import * as formStructure from "rel-enc/dist/client/form-structure";
import {html} from "js-to-html";
// import * as myOwn from "myOwn";
import * as TypedControls from "typed-controls";
import * as bestGlobals from "best-globals";
import * as likeAr from "like-ar";
var changing = bestGlobals.changing;

TypedControls.VALUE_UNKNOWN_DATA='-9';

interface Estado {
    editable: boolean,
    estado: string,
    nombre: string,
    orden: number,
    rol: string,
    tipo_estado: string
}

function gotoInnerUrl(innerUrl:string, withRedirect:boolean=true){
    history.pushState(null, '', innerUrl);
    if(withRedirect){
        my.showPage();
    }
}
function arrayFlat<T>(arrays:T[][]):T[]{
    return [].concat.apply([], arrays);
}

myOwn.removeLocalStorage = function removeLocalStorage(key:string){
    if(my.cacheLocal[key]){
        delete my.cacheLocal[key]
    }
    localStorage.removeItem(key);
}

myOwn.getLocalStorage = function getLocalStorage(key:string){
    if(!my.cacheLocal){
        my.cacheLocal={};
    }
    return my.cacheLocal[key] || localStorage.getItem(key);
}

myOwn.setLocalStorage = function setLocalStorage(key:string, value:string){
    if(!my.cacheLocal){
        my.cacheLocal={};
    }
    my.cacheLocal[key] = value
    localStorage.setItem(key,value);
}
export type RespuestasAlDetalle={valor:number,icon:string,status?:'inte'|'inc'|'ok'};
export type Detail={
    formId:string, 
    annio:string, 
    edad:string, 
    variablesRespuestas:string[], 
    icons: {variable:string,respuestas:RespuestasAlDetalle[]}[], 
    instruccion?:string, 
    instruccionPie?:string,
    variableFin:string, 
    variableFinPadre?:string
};
export type Head={formId:string, primerEdad:number, iconFileName:string, soloSi:string, section:string};
export type DataColumn={
    [key:string]:{
        head:Head
        detail:Detail
        repite: (row: any) => number
        unidad_analisis:string
    }
};
const respuestasCuidado:RespuestasAlDetalle[]=[
    {valor:1, icon:'f6r1.png'},
    {valor:2, icon:'f6r2.png'},
    {valor:3, icon:'f6r3.png'},
    {valor:4, icon:'f6r4.png'},
    {valor:0,icon: '00_interrumpe.png', status:'inte'},
]
const respuestasDificultades:RespuestasAlDetalle[]=[
    {valor:1, icon:'dificultades_algunas.png'},
    {valor:2, icon:'dificultades_muchas.png'},
    {valor:3, icon:'dificultades_no_puede.png'},
    {valor:0,icon: '00_interrumpe.png', status:'inte'},
]
const dataColumn:DataColumn={
    F2      :{head:{
                formId:'F:F2' ,primerEdad:1 , iconFileName:'01_residencia.png', soloSi:'eder2_2', section:'res'
            },detail:{
                formId:"F:F2det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder2_3'],
                icons:[
                    {
                        variable: 'eder2_3',
                        respuestas:[
                            {valor:1,icon: '01_caba.png'},
                            {valor:2,icon: '01_bsas.png'},
                            {valor:3,icon: '01_otra_prov.png'},
                            {valor:4,icon: '01_otro_pais.png'},
                            {valor:88,icon: 'ns.png'},
                            {valor:99,icon: 'nc.png'},
                        ]
                    }
                ], 
                instruccion:'Podría decirme los lugares donde vivió por lo menos un año en forma continua, y la edad que tenía o año de llegada?',
                variableFin:'f2_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F3      :{head:{ 
                formId:'F:F3' ,primerEdad:0 , iconFileName:'02_vivienda.png'       , soloSi:'eder3_1', section:'viv'
            },detail:{
                formId:"F:F3det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder3_2','eder3_3','eder3_4','eder3_5','eder3_6','eder3_7'], 
                icons:[
                    {
                        variable: 'eder3_2',
                        respuestas:[
                            {valor:1,icon: '02_mudanza.png'},
                            {valor:2,icon: '02_cambio_vivienda.png'},
                        ]
                    },
                    {
                        variable: 'eder3_6',
                        respuestas:[
                            {valor:1,icon: 'casa.png'},
                            {valor:2,icon: 'casa.png'},
                        ]
                    }
                ], 
                instruccion:'Indique cada vez que se mudó de vivienda',
                variableFin:'f3_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F4      :{head:{
                formId:'F:F4' ,primerEdad:0 , iconFileName:'03_educacion.png'      , soloSi:'eder4_1', section:'edu'
            },detail:{
                formId:"F:F4det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder4_2','eder4_3','eder4_4'],
                icons:[
                    {
                        variable: 'eder4_2',
                        respuestas:[
                            {valor:1,icon: '03_jardin_maternal.png'},
                            {valor:2,icon: '03_jardin.png'},
                            {valor:3,icon: '03_primaria.png'},
                            {valor:4,icon: '03_secundaria.png'},
                            {valor:5,icon: '03_terciario.png'},
                            {valor:6,icon: '03_universitario.png'},
                            {valor:7,icon: '03_postgrado.png'},
                            {valor:8,icon: '03_especial.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ], 
                instruccion:'Dígame los períodos de por lo menos un año lectivo durante los cuales ud se escolarizó o curso estudios',
                variableFin:'f4_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F5      :{head:{
                formId:'F:F5' ,primerEdad:0, iconFileName:'04_trabajo.png'        , soloSi:'eder5_1', section:'tra'
            },detail:{
                formId:"F:F5det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder5_2','eder5_3','eder5_4','eder5_5','eder5_6','eder5_7','eder5_8','eder5_9'],
                icons:[
                    {
                        variable: 'eder5_2', 
                        respuestas:[
                            {valor:1,icon: '04_trabajo.png'},
                            {valor:2,icon: '04_cambio_trabajo.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'En que año y edad tenía cuando inició su (primer/siguiente) trabajo en el que trabajó al menos un año',
                variableFin:'f5_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F5_10   :{head:{
                formId:'F:F5_10' ,primerEdad:0, iconFileName:'f5_10.png'        , soloSi:'ti1' /*en realidad vale para todos*/, section:'tra'
            },detail:{
                formId:"F:F5_10det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder5_10'],
                icons:[
                    {
                        variable: 'eder5_10', 
                        respuestas:respuestasCuidado // que tenga una respuesta de más no molesta, simplemente no se muestra
                    }
                ],
                variableFin:'f5_10_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2A   :{head:{
                formId:'F:F6_2A' ,primerEdad:0, iconFileName:'05_discapacitado.png', soloSi:'eder6_2a_dis', section: 'no remu'
            },detail:{
                formId:"F:F6_2Adet" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder6_2a'],
                icons:[
                    {
                        variable: 'eder6_2a',
                        respuestas:respuestasCuidado
                    }
                ],
                instruccion:'Podría decirme los períodos de al menos un año durante los cuales cuidó a alguna persona con discapacidad',
                variableFin:'f6_2a_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2B   :{head:{
                formId:'F:F6_2B' ,primerEdad:0, iconFileName:'iconosEDER_v3-63.png', soloSi:'eder6_2b_dis', section: 'no remu'
            },detail:{
                formId:"F:F6_2Bdet" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder6_2b'],
                icons:[
                    {
                        variable: 'eder6_2b',
                        respuestas:respuestasCuidado
                    }
                ],
                instruccion:'Podría decirme los períodos de al menos un año en los cuales cuidó a hijos propios o del conyuge de 0-14 años',
                variableFin:'f6_2b_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2C   :{head:{
                formId:'F:F6_2C' ,primerEdad:0, iconFileName:'iconosEDER_v3-65.png', soloSi:'eder6_2c_dis', section: 'no remu'
            },detail:{
                formId:"F:F6_2Cdet" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder6_2c'],
                icons:[
                    {
                        variable: 'eder6_2c',
                        respuestas:respuestasCuidado
                    }
                ],
                instruccion:'Podría decirme los períodos de al menos un año durante los cuales cuidó a otros niños de 0-14 años',
                variableFin:'f6_2c_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2D   :{head:{
                formId:'F:F6_2D' ,primerEdad:0, iconFileName:'iconosEDER_v3-64.png', soloSi:'eder6_2d_dis', section: 'no remu'
            },detail:{
                formId:"F:F6_2Ddet" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder6_2d'],
                icons:[
                    {
                        variable: 'eder6_2d',
                        respuestas:respuestasCuidado
                    }
                ],
                instruccion:'Podría decirme los períodos de al menos un año durante los cuales cuidó a personas de 15-64 años',
                variableFin:'f6_2d_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_2E   :{head:{
                formId:'F:F6_2E' ,primerEdad:0, iconFileName:'f2_6e.png', soloSi:'eder6_2e_dis', section: 'no remu'
            },detail:{
                formId:"F:F6_2Edet" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder6_2e'],
                icons:[
                    {
                        variable: 'eder6_2e',
                        respuestas:respuestasCuidado
                    }
                ],
                instruccion:'Podría decirme los períodos de al menos un año durante los cuales cuidó a personas de 65 años y más',
                variableFin:'f6_2e_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F6_3    :{head:{
                formId:'F:F6_3' ,primerEdad:0, iconFileName:'05_tareas_domesticas.png', soloSi:'ti1' /*en realidad vale para todos*/, section: 'no remu'
            },detail:{
                formId:"F:F6_3det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder6_3'],
                icons:[
                    {
                        variable: 'eder6_3',
                        respuestas:respuestasCuidado // que tenga una respuesta de más no molesta, simplemente no se muestra
                    }
                ],
                instruccion:'Podría decirme los períodos de al menos un año durante los cuales realizó tareas domésticas',
                variableFin:'f6_3_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },   
    F7_3    :{head:{
                formId:'F:F7_3' ,primerEdad:0 , iconFileName:'06_padre.png', soloSi:'eder7_3_dis', section:'fam orig'
            },detail:{
                formId:"F:F7_3det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder7_3'],
                icons:[
                    {
                        variable: 'eder7_3',
                        respuestas:[
                            {valor:1,icon: '06_padre.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales convivió con su padre',
                variableFin:'f7_3_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_4    :{head:{
                formId:'F:F7_4' ,primerEdad:0 , iconFileName:'06_madre.png', soloSi:'eder7_4_dis', section:'fam orig'
            },detail:{
                formId:"F:F7_4det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder7_4'],
                icons:[
                    {
                        variable: 'eder7_4',
                        respuestas:[
                            {valor:1,icon: '06_madre.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales convivió con su madre',
                variableFin:'f7_4_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_5    :{head:{
                formId:'F:F7_5' ,primerEdad:0 , iconFileName:'f7_5.png', soloSi:'eder7_5_dis', section:'fam orig'
            },detail:{
                formId:"F:F7_5det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder7_5'],
                icons:[
                    {
                        variable: 'eder7_5',
                        respuestas:[
                            {valor:1,icon: 'f7_5.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales convivió con la pareja de su padre o madre',
                variableFin:'f7_5_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_6    :{head:{
                formId:'F:F7_6' ,primerEdad:0 , iconFileName:'f7_6.png', soloSi:'eder7_6_dis', section:'fam orig'
            },detail:{
                formId:"F:F7_6det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder7_6'],
                icons:[
                    {
                        variable: 'eder7_6',
                        respuestas:[
                            {valor:1,icon: 'f7_6.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales convivió con algún hermano o hermana',
                variableFin:'f7_6_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F7_7    :{head:{
                formId:'F:F7_7' ,primerEdad:0 , iconFileName:'f7_7.png', soloSi:'eder7_7_dis', section:'fam orig'
            },detail:{
                formId:"F:F7_7det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder7_7'],
                icons:[
                    {
                        variable: 'eder7_7',
                        respuestas:[
                            {valor:1,icon: 'f7_7.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales convivió con alguna otra persona de su familia de origen (abuela, abuelo, primo, tío, etc.)',
                variableFin:'f7_7_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F8      :{head:{
                formId:'F:F8' ,primerEdad:10 , iconFileName:'07_conyuge.png', soloSi:'ti1', section:'cony'
            },detail:{
                formId:"F:F8det" ,annio:'annio_c' , edad:'edad_c', variablesRespuestas:['eder8_3'],
                icons:[
                    {
                        variable: 'eder8_3',
                        respuestas:[
                            {valor:1,icon: 'f8-1.png'},
                            {valor:2,icon: 'f8-2.png'},
                            {valor:3,icon: 'f8-3.png'},
                            {valor:4,icon: 'f8-4.png'},
                            {valor:5,icon: 'f8-5.png'},
                            {valor:6,icon: 'f8-6.png'},
                            {valor:7,icon: 'f8-7.png'},
                            {valor:8,icon: 'f8-8.png'},
                            {valor:9,icon: 'f8-9.png'},
                        ]
                    }
                ],
                variableFin:'f8_fin',
                variableFinPadre:'f8_padre_fin',
                instruccion:'Digame los períodos de al menos un año donde cambió la situación conyugal?',
                instruccionPie:'Digame los períodos de al menos un año durante los cuales se interrumpió o cambió la corresidencia?',
            },repite: row=>row.conyuges.length || 1 ,
            unidad_analisis:'annios_conyuges',
            },
    F9_1    :{head:{
                formId:'F:F9_1' ,primerEdad:10 , iconFileName:'08_suegros.png', soloSi:'eder9_1_dis', section:'fam pol'
            },detail:{
                formId:"F:F9_1det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder9_1'],
                icons:[
                    {
                        variable: 'eder9_1',
                        respuestas:[
                            {valor:1,icon: '08_suegros.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales Ud. convivió con su suegro y/o suegra',
                variableFin:'f9_1_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F9_2    :{head:{
                formId:'F:F9_2' ,primerEdad:10 , iconFileName:'08_hijos.png', soloSi:'eder9_2_dis', section:'fam pol'
            },detail:{
                formId:"F:F9_2det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder9_2'],
                icons:[
                    {
                        variable: 'eder9_2',
                        respuestas:[
                            {valor:1,icon: '08_hijos.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales Ud. convivió con hijos/as de conyuge',
                variableFin:'f9_2_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F9_3    :{head:{
                formId:'F:F9_3' ,primerEdad:10 , iconFileName:'08_otros.png', soloSi:'eder9_3_dis', section:'fam pol'
            },detail:{
                formId:"F:F9_3det" ,annio:'annio' , edad:'edad', variablesRespuestas:['eder9_3'],
                icons:[
                    {
                        variable: 'eder9_3',
                        respuestas:[
                            {valor:1,icon: '08_otros.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales Ud.convivió con alguna otra persona de su familia política(cuñado,tío de su cónyuge etc)',
                variableFin:'f9_3_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F10     :{head:{
                formId:'F:F10',primerEdad:10 , iconFileName:'09_hijos.png', soloSi:'ti1', section:'hijos'
            },detail:{
                formId:"F:F10det",annio:'annio_h' , edad:'edad_h', variablesRespuestas:['eder10_7'],
                icons:[
                    {
                        variable: 'eder10_7',
                        respuestas:[
                            {valor:1,icon: '09_hijos.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                            {valor:3,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame los períodos de al menos un año durante los cuales Ud. convivió con su hijo _______',
                variableFin:'f10_fin',
                variableFinPadre:'f10_padre_fin'
            },repite: row=>row.hijos.length || 1,
            unidad_analisis:'annios_hijos',
            },
    F11     :{head:{
                formId:'F:F11',primerEdad:10 , iconFileName:'10_anticonceptivos.png', soloSi:'ti1', section:'antic'
            },detail:{
                formId:"F:F11det",annio:'annio' , edad:'edad', variablesRespuestas:['eder11_3'],
                icons:[
                    {
                        variable: 'eder11_3',
                        respuestas:[
                            {valor:1,icon: '10_anticonceptivos.png'},
                            {valor:2,icon: '10_anticonceptivos.png'},
                            {valor:3,icon: '10_anticonceptivos.png'},
                            {valor:4,icon: '10_anticonceptivos.png'},
                            {valor:5,icon: '10_anticonceptivos.png'},
                            {valor:6,icon: '10_anticonceptivos.png'},
                            {valor:7,icon: '10_anticonceptivos.png'},
                            {valor:8,icon: '10_anticonceptivos.png'},
                            {valor:9,icon: '10_anticonceptivos.png'},
                            {valor:10,icon: '10_anticonceptivos.png'},
                            {valor:11,icon: '10_anticonceptivos.png'},
                            {valor:88,icon: 'ns.png'},
                            {valor:99,icon: 'nc.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Indique los períodos de al menos un año en que usted o su pareja hicieron algo para no tener hijos o retrasar un embarazo',
                variableFin:'f11_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_1   :{head:{
                formId:'F:F12_1',primerEdad:0 , iconFileName:'11_vista.png', soloSi:'eder12_1a_dis', section:'disc'
            },detail:{
                formId:"F:F12_1adet",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_1a'],
                icons:[
                    {
                        variable:'eder12_1a',
                        respuestas: respuestasDificultades
                    }
                ],
                variableFin:'f12_1_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_1b   :{head:{
                formId:'F:F12_1b',primerEdad:0 , iconFileName:'11_oido.png', soloSi:'eder12_1b_dis', section:'disc'
            },detail:{
                formId:"F:F12_1bdet",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_1b'],
                icons:[
                    {
                        variable:'eder12_1b',
                        respuestas: respuestasDificultades
                    }
                ],
                variableFin:'f12_1b_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_1c   :{head:{
                formId:'F:F12_1c',primerEdad:0 , iconFileName:'caminar.png', soloSi:'eder12_1c_dis', section:'disc'
            },detail:{
                formId:"F:F12_1cdet",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_1c'],
                icons:[
                    {
                        variable:'eder12_1c',
                        respuestas: respuestasDificultades
                    }
                ],
                variableFin:'f12_1c_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_1d   :{head:{
                formId:'F:F12_1d',primerEdad:0 , iconFileName:'concentrarse.png', soloSi:'eder12_1d_dis', section:'disc'
            },detail:{
                formId:"F:F12_1ddet",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_1d'],
                icons:[
                    {
                        variable:'eder12_1d',
                        respuestas: respuestasDificultades
                    }
                ],
                variableFin:'f12_1d_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_1e   :{head:{
                formId:'F:F12_1e',primerEdad:0 , iconFileName:'cuidadopersonal.png', soloSi:'eder12_1e_dis', section:'disc'
            },detail:{
                formId:"F:F12_1edet",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_1e'],
                icons:[
                    {
                        variable:'eder12_1e',
                        respuestas: respuestasDificultades
                    }
                ],
                variableFin:'f12_1e_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_1f   :{head:{
              formId:'F:F12_1f',primerEdad:0 , iconFileName:'comunicarse.png', soloSi:'eder12_1f_dis', section:'disc'
            },detail:{
                formId:"F:F12_1fdet",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_1f'],
                icons:[
                    {
                        variable:'eder12_1f',
                        respuestas: respuestasDificultades
                    }
                ],
                variableFin:'f12_1f_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
    F12_3   :{head:{
                formId:'F:F12_3',primerEdad:0 , iconFileName:'11_certificado.png', soloSi:'eder12_3_dis', section:'disc'
            },detail:{
                formId:"F:F12_3det",annio:'annio' , edad:'edad', variablesRespuestas:['eder12_4'],
                icons:[
                    {
                        variable: 'eder12_4',
                        respuestas:[
                            {valor:1,icon: '11_certificado.png'},
                            {valor:0,icon: '00_interrumpe.png', status:'inte'},
                        ]
                    }
                ],
                instruccion:'Dígame todos los períodos de al menos un año durante los cuales ud. tuvo certificado de discapacidad',
                variableFin:'f12_3_fin'
            },repite: _=>1,
            unidad_analisis:'annios_personas',
            },
};

const IMAGE_SIZE = "50";

function getDetailForFormId(formId:string):Detail|undefined{
    if(formId){
        var detail = likeAr(dataColumn).map(columnDef=>
            columnDef.detail
        ).array().find(detail=>
            detail.formId == formId
        );
        if(!detail){
            if(dataColumn[formId]){
                return dataColumn[formId].detail;
            }
            formId=formId.replace(/^F:/,'');
            if(dataColumn[formId]){
                return dataColumn[formId].detail;
            }
            throw new Error('error al buscar detalle del formulario');
        }
        return detail;
    }
}
function getElementIndex(formManager:formStructure.FormManager,analysisUnit:string,annio:number,edad:number, varnameAnnio:string, varnameEdad:string):number{
    var index:number = formManager.formData[analysisUnit].findIndex(function(annioPersona:any){
        return annioPersona[varnameAnnio] == annio || annioPersona[varnameEdad] == edad
    });
    return index
}
//function getElementIndexAfter(formManager:formStructure.FormManager,analysisUnit:string,annio:number,edad:number, varnameAnnio:string, varnameEdad:string):number{
//    var index:number = formManager.formData[analysisUnit].findIndex(function(annioPersona:any){
//        return annioPersona[varnameAnnio] > annio || annioPersona[varnameEdad] > edad
//    });
//    return index
//}
function getCasillerosVarnamesForAnnioAndEdad(formId:string){
    var detail = getDetailForFormId(formId)!;
    var varnameAnnio=detail.annio;
    var varnameEdad=detail.edad;
    return {varnameAnnio, varnameEdad}
}

function loadFormFor(formManager:formStructure.FormManager, formId:string ,analysisUnit:string, annio:number, edad:number, callerElement:HTMLElement, stack?:{analysisUnit?:string, position?:number, formId:string}[]):number|undefined{
    var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formId)
    try{
        var newFormData = formManager.formData;
        if(stack){
            var formManagerForSon = getFormManagerForStack(formManager,formId,stack);
            newFormData=formManagerForSon.formData;
            formManagerForSon.surveyManager.statusCasilleros={};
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
function getIconForAnswer(formManager:formStructure.FormManager, formId: string, index:number, analysisUnit: string,uaElementNumber:number):string|null{
    var path=my.path.img;
    var getIconForDataColumnDetail = function getIconForDataColumnDetail(dataColumnDetail:Detail, formData:any){
        var estaRespondida = function estaRespondida(formData:any, variablesAObservar:string[]):boolean{
            return variablesAObservar.find(variable=>formData[variable]!=null) != undefined
        }
        if(estaRespondida(formData,dataColumnDetail.variablesRespuestas)){
            //busco respuesta según especificacion
            var resultIcon:string|undefined;
            var status='ok';
            dataColumnDetail.icons.find(function(iconDef){
                var valor = formData[iconDef.variable];
                var resultRta = iconDef.respuestas.find(function(rtaDef){
                    return rtaDef.valor==valor;
                });
                if(resultRta!=null){
                    resultIcon=resultRta.icon;
                    status=resultRta.status||'ok';
                    return true;
                }
                return false;
            });
            if(resultIcon!=null){
                return {path:path+=resultIcon, status:status};
            }else{
                return {path:path+='inc.png', status:'inc'};
            }
        }else{
            return null
        }
    }
    var detail:Detail = getDetailForFormId(formId);
    var formData=formManager.formData[analysisUnit][index];
    var info = getIconForDataColumnDetail(detail,formData);
    if(info != null){
        //exepcion para pregunta eder8_6
        if(analysisUnit=='annios_conyuges'){
            var eder8_6= formManager.formData[analysisUnit][index].eder8_6;
            if(eder8_6==1){
                info.status='inte';
            }else if(eder8_6==2){
                info.status='ok';
            }
        }
        //fin excepcion
        formManager.surveyManager.statusCasilleros[JSON.stringify([formId,analysisUnit,index-1,uaElementNumber])] = info;
        return info.path;
    }else{
        while(index>0 && info==null){
            index--;
            info = formManager.surveyManager.statusCasilleros[JSON.stringify([formId,analysisUnit,index-1,uaElementNumber])];
        }
        if(info != null){
            return 'img/00_relleno_'+info.status+'.png';
        }
    }
    return null;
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
function createImgForOpenOrCreateForm(formManager:formStructure.FormManager, formId:string ,analysisUnit:string, annio:number, edad:number, habilitado:boolean, stack?:{analysisUnit?:string, position?:number, formId:string}[],colIndex?:number):HTMLImageElement{
    try{
        if(stack){
            var formManagerForSon = getFormManagerForStack(formManager, formId, stack)
        }
        var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formId)
        //busco si existe elemento
        var index:number = getElementIndex(stack?formManagerForSon:formManager,analysisUnit,annio,edad,varnameAnnio,varnameEdad);
        var img = html.img({width:IMAGE_SIZE, height:IMAGE_SIZE}).create();
        // colorearColumna(formManager);
        if(index>=0){
            var iconPath = getIconForAnswer(stack?formManagerForSon:formManager, formId, index, analysisUnit,colIndex||0)
            if(iconPath){
                img.src = iconPath;
                if(/relleno/.test(iconPath) && formId=='F:F3det' && formManager.formData.annios_personas[edad].eder2_3 && formManager.formData.eder3_1){
                    img.src='img/03_debe_informar.png';
                }else if(!habilitado 
                    && !(formId=='F:F2det' && (edad==0 || /relleno/.test(iconPath))) 
                    && !(formId=='F:F3det' && (edad==0 || /relleno/.test(iconPath) || /cambio/.test(iconPath)))
                ){
                    img.setAttribute('casillero-inconsistente','1')
                }
            }else{
                if(formId=='F:F3det' && formManager.formData.annios_personas[edad].eder2_3 && formManager.formData.eder3_1){
                    img.src='img/03_debe_informar.png';
                }else if(habilitado){
                    img.removeAttribute('src'); 
                }else{
                    img.src = 'img/no-habilitado.png'
                }
            }
        }
        if((habilitado || iconPath || formId=='F:F3det' && edad==0) && !(formId=='F:F2det' && edad==0)){
            img.onclick=function(){
                loadFormFor(formManager,formId,analysisUnit,annio,edad, img, stack);
            }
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
    var queElemento=surveyManager.iluminarEncabezados?'th':'td';
    styleElement.textContent='table#serie-tiempo tr '+queElemento+':nth-child('+surveyManager.columnaAIluminar+') { background-color: #FFF }';
    var div=document.getElementById('serie-tiempo-caption');
    if (div) {
        if(surveyManager.iluminarEncabezados){
            div.textContent='';
        }else{
            var detail = getDetailForFormId(surveyManager.columnaFormId);
            if(detail){
                div.textContent=detail.instruccion||formManager.surveyManager.headerName;
            }else{
                //termina de cargar, pintar volver de azul
            }
        }
    }
}
function createReadyOrEndImage(formManager: formStructure.FormManager, formId:string,tablaRetroFormManager: formStructure.FormManager,index?:number):HTMLImageElement{
    //Borro la variable del padre si se le habia marcado como listo antes de cargar conyuges/hijos
    if(tablaRetroFormManager.formData.conyuges.length){
        tablaRetroFormManager.formData[getDetailForFormId('F:F8det').variableFinPadre]=null;
        formManager.saveSurvey();
    }
    if(tablaRetroFormManager.formData.hijos.length){
        tablaRetroFormManager.formData[getDetailForFormId('F:F10det').variableFinPadre]=null;
        formManager.saveSurvey();
    }
    var varListo = getDetailForFormId(formId).variableFin;
    var formIdListo = formManager.formData[varListo];
    if(formIdListo===undefined){
        var varListoPadre = getDetailForFormId(formId).variableFinPadre;
        formIdListo = formManager.formData[varListoPadre];
    }
    var readyOrEndImg;
    var createImg = function createImg(){
        var img=html.img({width:IMAGE_SIZE, height:IMAGE_SIZE}).create();
        img.src=my.path.img+'pie_ok.png';
        return img;
    }
    var imagenPieVacio='pie_vacio.png';
    if(formId=='F:F4det' || formId=='F:F8det' && tablaRetroFormManager.formData.conyuges.length){
        imagenPieVacio='pie_form.png';
    }
    var loadFormIfNeeded = function loadFormIfNeeded(){
        if(formId=='F:F4det'|| formId=='F:F8det' && tablaRetroFormManager.formData.conyuges.length){
            //levanto form
            var infoCasillero = formManager.surveyManager.surveyMetadata.structure['F:F4b'];
            var nombreFormulario = infoCasillero.data.casillero;
            var agregarOtroIgual=false;
            formStructure.FormManager.loadForm(nombreFormulario, formManager.formData,'personas', formManager.iPosition,  formManager, readyOrEndImg, null,true, agregarOtroIgual);
        }
        if(formId=='F:F8det' && tablaRetroFormManager.formData.conyuges.length){
            //levanto form
            var infoCasillero = formManager.surveyManager.surveyMetadata.structure['F:F-Cony-pie'];
            var nombreFormulario = infoCasillero.data.casillero;
            var agregarOtroIgual=false;
            formStructure.FormManager.loadForm(nombreFormulario, formManager.formData,'conyuges', formManager.iPosition,  tablaRetroFormManager, readyOrEndImg, null,true, agregarOtroIgual);
        }
    }
    if(formIdListo){
        readyOrEndImg=createImg();
        readyOrEndImg.onclick=function(){
            loadFormIfNeeded();
        }
    }else{
        readyOrEndImg=html.img({class:'boton-listo',width:IMAGE_SIZE, height:IMAGE_SIZE,src:my.path.img+imagenPieVacio}).create();
        readyOrEndImg.onclick=function(){
            if(varListo && formManager.formData[varListo]===null){
                formManager.formData[varListo]=1;
            }else{
                //lo busco en el padre
                varListo = getDetailForFormId(formId).variableFinPadre;
                formManager.formData[varListo]=1;
            }
            formManager.saveSurvey();
            var img=createImg();
            this.style.display='none';
            var parentTd=document.getElementById(formId+(index?('-'+index):'')+'-ready') as HTMLTableDataCellElement;
            parentTd.appendChild(img);
            if(varListo){
                if(formManager.surveyManager.columnaAIluminar<parentTd.cellIndex+2){
                    formManager.surveyManager.columnaAIluminar=parentTd.cellIndex+2;
                    formManager.surveyManager.iluminarEncabezados=true;
                }
                setTimeout(function(){
                    colorearColumna(tablaRetroFormManager);
                },1250)
                loadFormIfNeeded();
            }
        }
    }
    return readyOrEndImg;
}

function asegurarRenglon(formManager:formStructure.FormManager, lista:any[], unidadAnalisis:string, annio:number, edad:number, formId){
    var row = lista[edad]||formManager.createAndAddAnalysisUnit(unidadAnalisis);
    var {varnameAnnio, varnameEdad} = getCasillerosVarnamesForAnnioAndEdad(formId)
    row[varnameAnnio]=annio;
    row[varnameEdad]=edad;
    if(edad==0 && ('eder2_3' in row)){
        row.eder2_3 = formManager.formData.eder2_1;
    }
    formManager.saveSurvey();
}
function autocompleteVarIfExists(formManager:formStructure.FormManager, precedent:string|null, varname:string,value:any,precedentValue:any,siempre?:true){
    var control = formManager.controls[varname];
    if(control){
        if(precedent){
            var precedentControl = formManager.controls[precedent];
            precedentControl.addEventListener('update', function(){
                var precedentValueGetted = precedentControl.getTypedValue();
                if((precedentValue == null ? precedentValueGetted != null : precedentValueGetted == precedentValue) 
                    && (siempre || control.getTypedValue() == null)
                ){
                    var valueToSet = value instanceof Function ? value(formManager) : value;
                    control.setTypedValue(valueToSet,true);
                }
            });
        }else{
            if(!control.getTypedValue()){
                var valueToSet = value instanceof Function ? value(formManager) : value
                control.setTypedValue(valueToSet,true)
            }
        }
    }
}
async function irAConsistir(opts){
    gotoInnerUrl(my.menup+'w=consistir&id_caso='+opts.id_caso);
}
async function irAHojaDeRuta(opts,changeStatus?:boolean){
    if(opts.confirmar && !opts.confirmar.confirmado){
        opts.confirmar.disabled=true;
        if(!opts.confirmar.contenidoConfirmar){
            opts.confirmar.contenidoConfirmar=opts.confirmar.innerHTML;
        }
        opts.confirmar.style.width=opts.confirmar.offsetWidth + 'pk';
        var textoEntrante='¿Confirma?'.split('');
        opts.confirmar.innerHTML='';
        while(textoEntrante.length){
            var letra = textoEntrante.shift();
            opts.confirmar.textContent=opts.confirmar.textContent+letra;
            await bestGlobals.sleep(100);
        }
        opts.confirmar.confirmado=true;
        opts.confirmar.disabled=false;
        await bestGlobals.sleep(6000);
        opts.confirmar.confirmado=false;
        opts.confirmar.innerHTML=opts.confirmar.contenidoConfirmar;
    }else{
        if(changeStatus){
            //el change offlineMode hace reload y la url va a estar cambiada
            gotoInnerUrl(my.menup+'w=hdr',false);
            my.changeOfflineMode();
        }else{
            gotoInnerUrl(my.menup+'w=hdr');
        }
        
    }
}
function getCurrentTime(){
    return bestGlobals.timeInterval.iso(bestGlobals.datetime.now().toHms());
}
function estaEnLaCohorte(x){
    var fechNac = x.controls.p3a.getTypedValue();
    if(!fechNac || x.controls.p3b.getTypedValue() == null){
        return null;
    }
    var annio = fechNac.getFullYear();
    return annio>=1948 && annio<=1952 ||
           annio>=1968 && annio<=1972 ||
           annio>=1978 && annio<=1982 ? 1 : 2;
}
function rellenoPersonasYcantidades(formManager){
    var totales={
        total_m:0,
        total_r:0,
    };
    var personas=formManager.surveyManager.surveyData.personas;
    personas.forEach(function(persona:any,i:number){
        if(persona.p0===null){
            persona.p0=i+1;
        }
        if(persona.p1 || persona.p2 || persona.p3a || persona.p3b){
            totales.total_m++;
            if(persona.seleccion==1){
                totales.total_r++;
            }
        }
        if(formManager.surveyManager.surveyData.respond){
            formManager.surveyManager.surveyData.total_m = totales.total_m||null;
            formManager.surveyManager.surveyData.total_r = totales.total_r||null;
            if(formManager.controls.total_m){
                formManager.controls.total_m.setTypedValue(totales.total_m||null)
            }
            if(formManager.controls.total_r){
                formManager.controls.total_r.setTypedValue(totales.total_r||null)
            }
        }
        persona.visitas_personas.forEach(function(visita_p:any,i:number){
            if(visita_p.visita_p===null){
                visita_p.visita_p=i+1;
            }
        });
        persona.conyuges.forEach(function(conyuge:any,i:number){
            if(conyuge.conyuge===null){
                conyuge.conyuge=i+1;
            }
        });
        persona.hijos.forEach(function(hijo:any,i:number){
            if(hijo.hijo===null){
                hijo.hijo=i+1;
            }
        });
    });
    return totales;
}
function rellenarTotales(campo:"total_m"|"total_r"){
    return function(formManager){
        var totales=rellenoPersonasYcantidades(formManager);
        return totales[campo];
    }
}
function agregarBotonesVolverHdr(){
    if(my.offline.mode){
        var element = document.getElementById('volver-hdr-top');
        let layout = document.getElementById('main_layout');
        if(!element){
            let buttonTop=html.button({id:'volver-hdr-top', class:'volver-hdr'},'← Hoja de Ruta').create();
            buttonTop.onclick=function(){
                irAHojaDeRuta({confirmar:this})
            };
            layout.insertBefore(buttonTop, layout.firstChild);
        }
        var element = document.getElementById('volver-hdr-bottom');
        if(!element){
            let buttonBottom=html.button({id:'volver-hdr-bottom', class:'volver-hdr'},'← Hoja de Ruta').create();
            buttonBottom.onclick=function(){
                irAHojaDeRuta({confirmar:this})
            };
            layout.appendChild(buttonBottom);
        }
    }
}
function age(currentDate, birthDate){
    const currentDatePreviousDay = currentDate.add(bestGlobals.timeInterval({days:1})); // le agrego un dia a current date para que de bien la cuenta
    var diff = currentDatePreviousDay.sub(birthDate);
    var fechaRelativa = bestGlobals.datetime.ms(diff.getTime());
    return fechaRelativa.getFullYear() - 1970;
}
function consistenciaMomento1(formManager:formStructure.FormManager, varname:string, listOtherVarname:string[], fun:any, message:string){
    var control = formManager.controls[varname];
    function detectarInconsistencia(){
        console.log(control);
        var idInconsistencia = JSON.stringify({message, varname, listOtherVarname})
        var divInconsistencia = document.getElementById(idInconsistencia);
        if(fun(formManager.formData, formManager.surveyManager.surveyData)){
            if(!divInconsistencia){
                divInconsistencia = html.div({id:idInconsistencia, class:'inconsistencia'}, message).create();
                var box = formManager.controlBox[varname];
                if(box && box.parentNode){
                    box.parentNode.insertBefore(divInconsistencia,box.nextElementSibling);
                }
            }
            divInconsistencia.style.display='block';
        }else{
            if(divInconsistencia){
                divInconsistencia.style.display='none';
            }
        }
    }
    if(control){
        detectarInconsistencia();
        control.addEventListener('update',detectarInconsistencia);
        listOtherVarname.forEach(function(otraVarname){
            var otroControl = formManager.controls[otraVarname];
            if(otroControl){
                otroControl.addEventListener('update', detectarInconsistencia);
            }
        })
    }
}


function cons(antecedente:boolean, consecuente:boolean|(() => boolean)){
    // el consecuente solo se evalua si ocurre el antecedente,
    // no cambiar a circuito largo ni extraer el shortandif (operador ternario) a una variable porque se ejecutaría antes
    return !!antecedente && ! ((typeof consecuente == 'boolean')? !!consecuente: (<Function>consecuente)());
}

var consistenciasCliente:{label:string, destino:string, fun:(root:{}, surveyData:{})=>boolean, variables:{raiz:string[]}, varname?:string }[]=[{
    label:"si no comparten los gastos de comida debe haber más de un hogar",
    destino:'hogar',
    fun:(h:any)=>cons(h.v1==2, h.total_h>1),
    variables:{raiz:['v1', 'total_h']}
},{
    label:"si comparten los gastos de comida debe haber un hogar",
    destino:'hogar',
    fun:(h:any)=>cons(h.v1==1, h.total_h==1),
    variables:{raiz:['v1', 'total_h']}
},{
    label:"no coincide la cantidad de personas informadas",
    destino:'hogar',
    fun:(h:any)=>cons(h.total_m, h.total_m==h.personas.filter(p=>p.p1 || p.p2 || p.p3a).length),
    variables:{raiz:['total_m']}
},{
    label:"el último lugar de residencia debe ser esta ciudad",
    destino:'hogar',
    fun:(h:any)=>cons(true, h.ultimo_2_3==1),
    variables:{raiz:['ultimo_2_3']}
},{
    label:"por cada cambio en el lugar de residencia debe haber una mudanza",
    destino:'annios_personas',
    fun:(ap:any)=>cons(ap.eder2_3>0 && ap.edad>0, ap.eder3_2==1),
    variables:{raiz:['eder2_3','eder3_2']}
},{
    label:'no coincide la fecha de nacimiento con la edad',
    destino:'personas',
    fun:(root:any, survey:any)=>{
        var edad=Number(root.p3b);
        if(root.p3a && survey.f_realiz_o){
            var nacio=bestGlobals.date.iso(root.p3a);
            var encuesto=bestGlobals.date.iso(survey.f_realiz_o);
            return cons(!!edad,age(encuesto, nacio)==edad)
        } else {
            return cons(!!edad, true);
        }
    },
    varname:'p3b',
    variables:{raiz:['p3a']}
},{
    label:'no coincide el año con la fecha de nacimiento',
    destino:'personas',
    fun:(root:any, _survey:{})=>{
        return cons(root.eder1_1annio && root.p3a, ()=>bestGlobals.date.iso(root.p3a).getFullYear() == root.eder1_1annio )
    },
    varname:'eder1_1annio',
    variables:{raiz:['p3a']}
},{
    label:'no coincide el mes con el informado en la fecha de nacimiento',
    destino:'personas',
    fun:(root:any, _survey:{})=>{
        return cons(root.eder1_1mes && root.p3a, ()=>bestGlobals.date.iso(root.p3a).getMonth() + 1 == root.eder1_1mes )
    },
    varname:'eder1_1mes',
    variables:{raiz:['p3a']}
},{
    label:'el fallecimiento del padre es anterior al nacimiento del respondiente',
    destino:'personas',
    fun:(root:any, _survey:{})=>{
        return cons(root.eder7_1a && root.eder1_1annio, root.eder7_1a - root.eder1_1annio >= -1 )
    },
    varname:'eder7_1a',
    variables:{raiz:['eder1_1annio']}
},{
    label:'el fallecimiento de la madre es anterior al nacimiento del respondiente',
    destino:'personas',
    fun:(root:any, _survey:{})=>{
        return cons(root.eder7_2b && root.eder1_1annio, root.eder7_2b - root.eder1_1annio >= 0 )
    },
    varname:'eder7_2b',
    variables:{raiz:['eder1_1annio']}
}];

formStructure.SurveyManager.performCustomActionForLoadedFormManager = function performCustomActionForNewFormManager(formManager:formStructure.FormManager){
    console.log("myForm:", formManager)
    var sIdPartidoPorH = (sessionStorage.getItem('surveyId')||'').split('h');
    if(sIdPartidoPorH.length!==2){
        alertPromise('ATENCION. HUBO UN PROBLEMA CON EL CONTEO DE HOGARES. LLAME A LA OFICINA !!!!!')
    }
    var hogar = Number(sIdPartidoPorH[1]);
    autocompleteVarIfExists(formManager,'vh'    ,'hogar'       ,hogar , null   );
    autocompleteVarIfExists(formManager,'entrea','f_realiz_o'  ,bestGlobals.date.today(), 1   );
    autocompleteVarIfExists(formManager,null    ,'visita_fecha',bestGlobals.date.today(), null);
    autocompleteVarIfExists(formManager,null    ,'visita_hora' ,getCurrentTime          , null);
    autocompleteVarIfExists(formManager,null    ,'ti7_fecha'   ,bestGlobals.date.today(), null);
    autocompleteVarIfExists(formManager,null    ,'ti7_hora'    ,getCurrentTime          , null);
    autocompleteVarIfExists(formManager,null    ,'p0'          ,formManager.surveyManager.surveyData.personas.length , null);
    autocompleteVarIfExists(formManager,'ti1'   ,'ti4'         ,getCurrentTime          , 1   );
    autocompleteVarIfExists(formManager,'ti1'   ,'ti2'         ,(x:any)=>x.formData.p1  , 1   );
    autocompleteVarIfExists(formManager,'ti1'   ,'ti3'         ,(x:any)=>x.formData.p0-0||null, 1   );
    autocompleteVarIfExists(formManager,'v1'    ,'total_h'     ,1                       , 1   );
    autocompleteVarIfExists(formManager,'eder8_3','eder8_6'    ,(x:any)=>x.formData.eder8_3==9?null:(x.formData.eder8_3<5?2:1),null);
    autocompleteVarIfExists(formManager,'p3a'    ,'seleccion'  ,estaEnLaCohorte         , null, true);
    autocompleteVarIfExists(formManager,'p3b'    ,'seleccion'  ,estaEnLaCohorte         , null, true);
    autocompleteVarIfExists(formManager,'p3b'    ,'p4'         ,(x:any)=>x.formData.p0==1?1:null, null);
    autocompleteVarIfExists(formManager,'respond','total_m'    ,rellenarTotales('total_m') , null);
    autocompleteVarIfExists(formManager,'respond','total_r'    ,rellenarTotales('total_r') , null);
    consistenciasCliente.forEach(function(pauta){
        if(pauta.varname){
            try{
                consistenciaMomento1(formManager, pauta.varname, pauta.variables.raiz, pauta.fun, pauta.label);
            }catch(err){
                console.log('no pudo calcular la consistencia',pauta.label);
            }
        }
    });
    rellenoPersonasYcantidades(formManager);
    if(formManager.controls.p1){
        formManager.controls.p1.addEventListener('update', function(){
            var personas=formManager.surveyManager.surveyData.personas;
            if(personas && personas.length==1 && /,/.test(personas[0].p1) ){
                var nombres = personas[0].p1.split(',').map(x=>x.trim());
                var personaVacia = likeAr(personas[0]).map(value=>value instanceof Array?[]:null).plain();
                nombres.slice(1).forEach((nombre:string, i)=>{personas.push(changing(personaVacia,{p0:i+2, p1:nombre}))})
                formManager.controls.p1.setTypedValue(nombres[0],true);
                formManager.controls.p1.style.backgroundColor="#8DF";
            }
        });
    }
    formManager.surveyManager.surveyData.visitas_hogar.forEach(function(visita:any,i:number){
        if(visita.visita===null){
            visita.visita=i+1;
        }
    });
    formManager.saveSurvey();
    formManager.surveyManager.statusCasilleros={};
    if(formManager.formId=='F:CHo-S'){
        //TABLA RESUMEN T1A
        var tablaTIA=document.getElementById('resumen-T1-A') as HTMLTableElement;
        let hdrEncLSItem = my.getLocalStorage(sessionStorage.getItem('operativo')+'_hdr')
        let hdrEnc = hdrEncLSItem && hdrEncLSItem!=="null"? JSON.parse(hdrEncLSItem).encuestas.find((enc:any)=>enc.id_caso==sessionStorage.getItem('surveyId')): undefined;
        let sexoEquiv:{[key:string]:'1'|'2'} = {'V':'1', 'M':'2'};
        let hdrSexoBuscado:'1'|'2';
        if (hdrEnc){
            hdrSexoBuscado = sexoEquiv[hdrEnc.sx];
        }
        if(tablaTIA){
            formManager.surveyManager.surveyData.personas.forEach((persona:any)=>{
                if (!tablaTIA.rows[persona.p0].cells[3].textContent && persona.p1){
                    tablaTIA.rows[persona.p0].cells[3].textContent = persona.p1;
                }
                if (!tablaTIA.rows[persona.p0].cells[1].textContent){
                    let texto:string;
                    if (persona.seleccion == "2"){
                        texto = 'NO';
                    }else {
                        // seleccion is "1"
                        texto = 'Alt'
                        let n=0;
                        if (hdrEnc && hdrSexoBuscado && persona.p2==hdrSexoBuscado){
                            n++; // se encontró el sexo buscado
                        }
                        if(hdrEnc && hdrEnc.cohorte){
                            let edad = parseInt(persona.p3b);
                            let [minAge, maxAge] = hdrEnc.cohorte.split('a').map((age:string)=>parseInt(age.trim()));
                            if (minAge<= edad && edad <=maxAge) {
                                n++; // se encontró la cohorte buscada
                            }
                            if(n==2){
                                texto = 'Sí'
                            }
                        }else{
                            texto = 'Sí/Alt'
                        }
                    }
                    tablaTIA.rows[persona.p0].cells[1].textContent = texto;
                }
            })
        }
        //HOGARES
        var varname = 'total_h';
        var control = formManager.controls[varname];
        var buscarCasoEnMuestra = function buscarCasoEnMuestra(hdr:any, idCaso:string):{[key:string]:string}|undefined{
            return hdr.encuestas.find(function(lineaHdr:{[key:string]:string}){
                return lineaHdr.id_caso==idCaso
            })
        }
        var createHomesButtonsIfNecessary = function createHomesButtonsIfNecessary(){
            var cantHogares = control.getTypedValue();
            if(cantHogares && cantHogares>1){
                var varDiv:HTMLDivElement = formManager.elementsByIdCasillero[varname];
                var hdr = JSON.parse(my.getLocalStorage('eder2019_hdr'));
                var idCaso = sessionStorage.getItem('surveyId');
                var enc = idCaso.split('h')[0];
                var i=2;
                while(i<=cantHogares){
                    var numHogar = i;
                    var newIdCaso = enc+'h'+numHogar;
                    var newSurveyId = my.config.config.operativo+'_survey_'+newIdCaso;
                    var caso = JSON.parse(localStorage.getItem(newSurveyId));
                    if(!caso){
                        //agrego hogar
                        var aUStructure =  formManager.surveyManager.searchUaStructureByUa('hogares');
                        var newRow:any = {};
                        aUStructure.preguntas.forEach(function(pregunta){
                            newRow[pregunta.var_name] = pregunta.es_unidad_analisis?[]:null;
                        });
                        var casoPadre = buscarCasoEnMuestra(hdr, enc+'h1');
                        hdr.encuestas.push(changing(casoPadre,{id_caso:newIdCaso ,hogar:numHogar}));
                        my.setLocalStorage(newSurveyId, JSON.stringify(newRow));
                        caso=newRow;
                    }
                    i++;
                }
                my.setLocalStorage('eder2019_hdr',JSON.stringify(hdr));
            }
        }
        control.addEventListener('update',function(){
            createHomesButtonsIfNecessary()
        })
        createHomesButtonsIfNecessary();
    }else if(formManager.formId=='F:RETRO'){
        var formData=formManager.formData;
        var bloqueTablaDiv:HTMLDivElement = formManager.elementsByIdCasillero['tabla-annio-edad']
        if(!formData.eder1_1annio || !formManager.formData.eder1_1mes || !formManager.formData.ti1){
            bloqueTablaDiv.appendChild(html.h1("falta el año y/o el mes o la señal de realizado").create());
        }else if(formData.eder1_1annio<1920 || formManager.formData.eder1_1annio>2010){
            bloqueTablaDiv.appendChild(html.h1("año fuera de rango").create());
        }else{
            var annioInicial=formData.eder1_1annio-0;
            var annioActual=Math.min(bestGlobals.datetime.now().parts.year, my.config.config['annio-operativo']);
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
            var lastTh: HTMLTableHeaderCellElement|null=null
            var lastSection: string|null=null
            var getHeaderGroup = function getHeaderGroup(){
                return likeAr(dataColumn).map(columnDef=>{
                    if(lastTh && lastSection){
                        if(lastSection==columnDef.head.section){
                            lastTh.colSpan=lastTh.colSpan+columnDef.repite(formData)
                            return null
                        }
                    }
                    lastSection=columnDef.head.section;
                    lastTh = html.th({colspan:columnDef.repite(formData)},columnDef.head.section).create();
                    return lastTh
                }).array()
            }
            var columna = 2;
            formManager.surveyManager.columnaAIluminar = 0;
            var tablaResumen = html.table({id:'serie-tiempo'},[
                html.caption({id:'serie-tiempo-caption'}),
                html.tr({id:'header-group'},[
                    html.th(),
                    html.th(),
                ].concat(
                    getHeaderGroup()
                )),
                html.tr({},[
                    html.th('año'),
                    html.th('edad'),
                ].concat(
                    arrayFlat(likeAr(dataColumn).map(columnDef=>
                        bestGlobals.serie(1,columnDef.repite(formData)).map(numero=>{
                            columna++;
                            var formId=columnDef.head.formId;
                            var variableFin:string=columnDef.detail.variableFin;
                            var myFormData:any=formData;;
                            if(columnDef.unidad_analisis=='annios_conyuges'){
                                if(formData.conyuges.length){
                                    myFormData=formData.conyuges[numero-1]
                                }else{
                                    variableFin = columnDef.detail.variableFinPadre
                                }
                            }else if(columnDef.unidad_analisis=='annios_hijos'){
                                if(formData.hijos.length){
                                    myFormData=formData.hijos[numero-1];    
                                }else{
                                    variableFin = columnDef.detail.variableFinPadre;
                                }
                            }/*else{
                                variableFin = columnDef.detail.variableFin;
                                myFormData=formData;
                            }*/
                            if(!myFormData[variableFin] && !formManager.surveyManager.columnaAIluminar){
                                formManager.surveyManager.columnaAIluminar = columna;
                                formManager.surveyManager.columnaFormId = formId;
                                if(formData[columnDef.head.soloSi]==1){
                                    formManager.surveyManager.iluminarEncabezados = false;
                                }else if(formData[columnDef.head.soloSi]){
                                    formManager.surveyManager.columnaAIluminar = 0;
                                }else{
                                    formManager.surveyManager.iluminarEncabezados = true;
                                }
                            }
                            return html.th([createImgForLoadHeaderForm(formManager,formId,columnDef.head.iconFileName)])
                        })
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
                                var habilitado = edad>=columnDef.head.primerEdad;
                                if(formData[columnDef.head.soloSi] && formData[columnDef.head.soloSi]!=1){
                                    habilitado=0;
                                }
                                if(unidadAnalisis=='annios_personas'){
                                    return html.td([createImgForOpenOrCreateForm(formManager,columnDef.detail.formId,columnDef.unidad_analisis,annio,edad,habilitado)])
                                }else{
                                    if(unidadAnalisis=='annios_conyuges' && formData.conyuges.length){
                                        var stack=[{formId:dataColumn.F8.head.formId}, {analysisUnit:'conyuges', position:n, formId:'F:F-Cony'}];
                                        return html.td([createImgForOpenOrCreateForm(formManager,dataColumn.F8.detail.formId,columnDef.unidad_analisis,annio,edad,habilitado,stack,n)])
                                    }else if(unidadAnalisis=='annios_hijos' && formData.hijos.length){
                                        var stack=[{formId:dataColumn.F10.head.formId}, {analysisUnit:'hijos', position:n, formId:'F:F-Hijo'}];
                                        return html.td([createImgForOpenOrCreateForm(formManager,dataColumn.F10.detail.formId,columnDef.unidad_analisis,annio,edad,habilitado,stack,n)])
                                    }else{
                                        return html.td();
                                    }
                                }
                            })
                        ).array())
                    )).create()
                );
                bloqueTablaDiv.appendChild(tablaResumen);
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
                                return html.td({id:columnDef.detail.formId+'-ready'},[createReadyOrEndImage(formManager,columnDef.detail.formId,formManager)]);
                            }else{
                                var myFormManager:formStructure.FormManager=formManager;
                                if(unidadAnalisis=='annios_conyuges'){
                                    if(formManager.formData.conyuges.length){
                                        var formManagerForSon = new formStructure.FormManager(formManager.surveyManager,dataColumn.F8.detail.formId,formManager.formData.conyuges[n-1],formManager.stack);
                                        myFormManager=formManagerForSon;
                                    }
                                    return html.td({id:dataColumn.F8.detail.formId+'-'+n+'-ready'},[createReadyOrEndImage(myFormManager,dataColumn.F8.detail.formId,formManager,n)])
                                }else if(unidadAnalisis=='annios_hijos'){
                                    if(formManager.formData.hijos.length){
                                        var formManagerForSon = new formStructure.FormManager(formManager.surveyManager,dataColumn.F10.detail.formId,formManager.formData.hijos[n-1],formManager.stack);
                                        myFormManager=formManagerForSon;
                                    }
                                    return html.td({id:dataColumn.F10.detail.formId+'-'+n+'-ready'},[createReadyOrEndImage(myFormManager,dataColumn.F10.detail.formId,formManager, n)])
                                }else{
                                    return html.td();
                                }
                            }
                        })
                    ).array())
                )).create()
            );
        }
        setTimeout(function(){
            colorearColumna(formManager);
        },1250)
    }
    agregarBotonesVolverHdr()
}

formStructure.SurveyManager.prototype.saveSurvey = async function saveSurvey(){
    var self = this;
    self.dirty = true;
    if(!self.saveScheduled){
        self.saveScheduled=true;
        try{
            while(self.dirty){
                self.dirty=false;
                my.setLocalStorage(
                    self.surveyMetadata.operative +'_survey_'+self.surveyId, 
                    JSON.stringify(self.surveyData)
                );
                if(!my.offline.mode){
                    await myOwn.ajax.caso_guardar({
                        operativo:self.surveyMetadata.operative, 
                        id_caso:self.surveyId, 
                        datos_caso: self.surveyData
                    })
                }
                await bestGlobals.sleep(1000);
            }
        }finally{
            self.saveScheduled=false;
        }
    }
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

// myOwn.clientSides.generarRelevamiento={
//     update:function(_depot:myOwn.Depot, _fieldName:string){
//     },
//     prepare:function(depot:myOwn.Depot, fieldName:string){
//         var my=myOwn;
//         let td=depot.rowControls[fieldName];
//         let boton = html.button('generar').create();
//         td.buttonGenerar=boton;
//         td.innerHTML="";
//         td.appendChild(boton);
//         boton.onclick=async function(){
//             boton.style.title='generando formularios del recorrido '+depot.row.recorrido
//             boton.textContent='generando'
//             try{
//                 await my.ajax.generar_formularios({
//                     recorrido:depot.row.recorrido
//                 });
//                 boton.textContent='ok';
//                 setTimeout(function(){
//                     boton.textContent='generar';
//                 },3000);
//             }catch(err){
//                 boton.textContent='error'
//                 boton.style.title=err.message
//                 throw err;
//             }
//         }
//     }
// }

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

function cargarCaso(idCaso, layout){
    let datosCaso = JSON.parse(localStorage.getItem(my.config.config.operativo+'_survey_'+idCaso));
    var formPrincipal = my.getLocalStorage('formulario-principal');
    var opts = {buttons:{guardar:false,devolver:false}};
    var params={
        operativo:my.config.config.operativo,
        id_caso:idCaso,
        formulario: formPrincipal,
        datos_caso:datosCaso
    }
    myOwn.wScreens.proc.result.goToEnc(params, layout, opts)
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

myOwn.wScreens.editarEncuesta={
    parameters:[
        {name:'operativo', typeName:'text'   },
        {name:'enc'      , typeName:'text'   },
        {name:'hogar'    , typeName:'integer'},
    ],
    mainAction:async function(params,divResult){
        //TODO: para que se llama el table_data si no se usa?
        var rowTem = await my.ajax.table_data({table:'tem',
            fixedFields:[
                {fieldName:'operativo', value:params.operativo},
                {fieldName:'enc'      , value:params.enc      },
            ]
        });
        try{
            var id_caso = params.enc+'h'+params.hogar;
            var row = await my.ajax.caso_traer({operativo:my.config.config.operativo, id_caso:id_caso});
            var div = document.getElementById('main_layout');
            var opts = {buttons:{guardar:false,devolver:false}};
            myOwn.wScreens.proc.result.goToEnc(row, div, opts);
        }catch(err){
            alertPromise('la encuesta aún no fue generada');
            throw err
        }
    }
}

myOwn.clientSides.verCaso={
    update: false,
    prepare: function(depot:myOwn.Depot, fieldName:string){
        var cantHogares = depot.row['cant_hogares'];
        for(let i=1;i<=cantHogares;i++){
            var boton = my.createForkeableButton(
                {w:'editarEncuesta', autoproced:true, up:{operativo:depot.row.operativo, enc:depot.row.enc, hogar:i}},
                {
                    label:i==1?'ver':'hog '+i,
                    class:'grid-button',
                    preOnClick:function(){
                        if (!depot.row.dispositivo || depot.row.estado.includes('descargado')){ // TODO falta ajustar la condicion
                            return null;
                        }else{
                            return 'No es posible abrir la encuesta '+depot.row.enc + ' porque está en campo';
                        }
                    }
                }
            );
            depot.rowControls[fieldName].appendChild(boton);
        }
    }
};

function botonClientSideEnGrilla(opts: { nombreBoton: string, llamada: (depot: myOwn.Depot) => Promise<any> }) {
    return {
        prepare: function (depot: myOwn.Depot, fieldName: string) {
            var td = depot.rowControls[fieldName];
            var boton = html.button(opts.nombreBoton).create();
            td.innerHTML = "";
            td.appendChild(boton);
            var restaurarBoton = function () {
                boton.disabled = false;
                boton.textContent = opts.nombreBoton;
                boton.style.backgroundColor = '';
            }

            boton.onclick = function () {
                boton.disabled = true;
                boton.textContent = 'procesando...';
                opts.llamada(depot).then(function(result){
                    if(result && 'ok' in result){
                        if(result.ok){
                            depot.detailControls.inconsistencias.forceDisplayDetailGrid({});
                            boton.textContent =  result.message;
                            boton.title = result;
                            boton.style.backgroundColor = '#8F8';
                        }else{
                            throw new Error(result.message);
                        }
                    }
                    setTimeout(restaurarBoton, 2500);
                }, function (err) {
                    boton.textContent = 'error';
                    boton.style.backgroundColor = '#FF8';
                    alertPromise(err.message);
                })
            }
        }
    };
}

myOwn.clientSides.consistir = botonClientSideEnGrilla({
    nombreBoton: 'consistir',
    llamada: function (depot: myOwn.Depot) {
        return depot.row.rea? myOwn.ajax.consistir_encuesta({
            operativo: depot.row.operativo,
            id_caso: depot.row.enc
        }): alertPromise('La encuesta debe tener dato en rea para poder consistirla.');
    }
});

// myOwn.clientSides.correrConsistencias={
//     update:function(_depot:myOwn.Depot, _fieldName:string){
//     },
//     prepare:function(depot:myOwn.Depot, fieldName:string){
//         var my=myOwn;
//         let td=depot.rowControls[fieldName];
//         let boton = html.button('consistir').create();
//         td.buttonConsistir=boton;
//         td.innerHTML="";
//         td.appendChild(boton);
//         boton.onclick=async function(){
//             boton.style.title='consistiendo.... '+depot.row.recorrido
//             boton.textContent='00:00';
//             var empezo = bestGlobals.datetime.now();
//             var actualizador=setInterval(function(){
//                 var ahora = bestGlobals.datetime.now();
//                 var demora =ahora.sub(empezo); /* falta definir función sub en best-globals --ahora.sub(empezo); */
//                 boton.textContent=demora.toHms().replace(/^00:/,'');
//             },1000)
//             //await bestGlobals.sleep(5000);
//             try{
//                 await my.ajax.consistir_encuesta({
//                     operativo: my.config.config.operativo,
//                     id_caso: depot.row.id_caso
//                 });
//                 clearInterval(actualizador);
//                 boton.textContent='ok';
//                 setTimeout(function(){
//                     boton.textContent='consistir';
//                 },3000);
//             }catch(err){
//                 clearInterval(actualizador);
//                 boton.textContent='error'
//                 boton.style.title=err.message
//                 throw err;
//             }
//         }
//         if (depot.row.consistido==null || depot.row.modificado >depot.row.consistido){
//             boton.style.backgroundColor='#8CF'
//         }
//     }
// };    

function localStorageLeerEncuesta(enc){
    var encuestaJSON = localStorage.getItem('eder2019_survey_'+enc);
    if(encuestaJSON != null){
        return JSON.parse(encuestaJSON);
    }
    return null;
}

myOwn.wScreens.proc.result.ls_hdr_cargar=async function(result, divResult){
    var formPrincipal = result.casos[0]?result.casos[0].formulario:null;
    if(formPrincipal){
        my.setLocalStorage('formulario-principal',formPrincipal);
    }
    var operativo = my.config.config.operativo;
    result.casos.forEach(function(caso){
        my.setLocalStorage(operativo+'_survey_'+caso.id_caso,JSON.stringify(caso.datos_caso));
    })
    my.setLocalStorage('eder2019_hdr', JSON.stringify(result));
    //guardo cosas necesarias para que funcione el refresco de página sin ir a la base en meta-enc
    var surveyStructure = await my.ajax.operativo_estructura({operativo:operativo});
    my.setLocalStorage('estructura-'+operativo, JSON.stringify(surveyStructure));
    var preguntas:any = await my.ajax.preguntas_operativo_traer({operativo:operativo});
    my.setLocalStorage('UAInfo_'+ operativo, JSON.stringify(preguntas));
    my.setLocalStorage('formularioPrincipal_'+operativo, formPrincipal);
    //termino de guardar
    delete result.casos;
    var cargarHoja = function cargarHoja(divResult:HTMLDivElement){
        divResult.innerText='cargado... armando hoja de ruta';
        my.setLocalStorage('descargadoTodo','false');
        setTimeout(function(){
            irAHojaDeRuta({confirmar:null},true);
        },1000)
    }
    var checkDatetime = await my.ajax.controlar_fecha_hora({client_datetime:bestGlobals.datetime.now()});
    var button=html.button('cargar de todos modos').create();
    button.onclick=function(){
        cargarHoja(divResult)
    }
    if(checkDatetime.fecha_ok && checkDatetime.hora_ok){
        cargarHoja(divResult)
    }else{
        var p = html.p({}).create();
        divResult.appendChild(p)
        divResult.appendChild(button)
        if(!checkDatetime.fecha_ok){
            p.classList.add('danger');
            p.textContent='la fecha del iPad no coincide con servidor!'
        }else{
            p.classList.add('warning');
            p.textContent='la hora del iPad no coincide con servidor!'
        }
    }
}

myOwn.wScreens.hdr=async function(addrParams){
    let mainLayout = document.getElementById('main_layout')!;
    mainLayout.innerHTML="";
    addrParams.up=addrParams.up||{};
    if(!addrParams.up.imprimir){
        if(my.offline.mode){
            var appVersion = my.getLocalStorage('app-eder-version') || document.body.getAttribute('app-version');
            mainLayout.appendChild(
                html.div({id:'app-eder-version'},'versión: '+ appVersion).create()
            );
            mainLayout.appendChild(
                html.div({id:'app-cache-eder-version'},my.getLocalStorage('app-cache-version')).create()
            )
        }else{
            var appVersion = document.body.getAttribute('app-version');
            my.setLocalStorage('app-eder-version',appVersion);
            mainLayout.appendChild(
                html.div({id:'app-eder-version'},'versión: '+ appVersion).create()
            );
        }
    }
    var layout=html.div({class:"hdr-eder"}).create();
    mainLayout.appendChild(layout);
    if(!addrParams.up.imprimir){
        var hdrContent = JSON.parse(my.getLocalStorage('eder2019_hdr'));
    }else{
        var hdrContent = await my.ajax.hdr_contenido({persona:addrParams.up.persona, fecha:addrParams.up.fecha});
    }
    if(!hdrContent){
        layout.textContent='No hay hoja de ruta';
    }else{
        var hdr:{encuestas:{[key:string]:string}[], cuotas:{titCol:string[], celdas:{z:string,sx:string,sxrg_autorizado:string[] }[]}} = hdrContent;
        if(hdr.encuestas && hdr.encuestas.length){
            var tablaCuotas= html.table({class:'hdr-tabCuota'},
                [html.tr([html.th(hdr.cuotas.celdas[0].z)].concat(
                    hdr.cuotas.titCol.map(function(tc){
                        return html.th(tc);
                    }) )
                )].concat(
                    hdr.cuotas.celdas.map(function(fila_sx){
                        return html.tr([html.td(fila_sx.sx)].concat(
                            fila_sx.sxrg_autorizado.map(function(tf){
                                return html.td(tf);
                            }))
                        )
                    })
                )
            ).create();
            var botonBackup = html.button('backup').create();
            var botonDevolverTodo = html.button('enviar todo').create();
            var divClave = html.div({id:'div-clave', contenteditable:true}).create();
            divClave.contentEditable='true';
            divClave.onblur=function(){
                if((divClave.textContent||'').trim()==my.config.config["pass-consola"]){
                    location.href='./ext/consola.html';
                }
            }
            var getEncuestasFromHdr = function getEncuestasFromHdr(ignorarPruebas:boolean){
                var encuestas:any[]=[];
                var operativo = my.config.config.operativo;
                var encuestasAux = hdr.encuestas;
                if(ignorarPruebas){
                    encuestasAux = encuestasAux.filter(function(encuesta){
                        return encuesta.calle != 'PRUEBA' //HACKAZO para que no envie encuestas de prueba
                    })
                }
                encuestasAux.map(function(encuesta){
                    var datosCaso = JSON.parse(localStorage.getItem(operativo+'_survey_'+encuesta.id_caso));
                    encuestas.push({ope:operativo, idCaso: encuesta.id_caso, datosCaso:datosCaso})
                });
                return encuestas;
            }
            botonDevolverTodo.onclick=function(){
                var message = 'confirma el envío?';
                confirmPromise(message).then(async function(){
                    var encuestas=getEncuestasFromHdr(true);
                    botonDevolverTodo.title='enviando...';
                    try{
                        await my.ajax.descargar_dispositivo({encuestas:encuestas});
                        botonDevolverTodo.textContent='listo';
                        botonDevolverTodo.title='todo enviado';
                        encuestas.forEach(e=>{
                            var encuestaDescargada = e.datosCaso;
                            encuestaDescargada.descargado=true;
                            my.setLocalStorage(e.ope+'_survey_'+e.idCaso, JSON.stringify(encuestaDescargada));
                        });
                        my.setLocalStorage('descargadoTodo','true');
                    }catch(err){
                        botonDevolverTodo.textContent='error'
                        botonDevolverTodo.title=err.message
                        throw err;
                    }
                });         
            }
            botonBackup.onclick=async function(){
                var encuestas=getEncuestasFromHdr(false);
                try{
                    await my.ajax.dispositivo_backup({encuestas:encuestas});
                    botonBackup.textContent='backup realizado!';
                    botonBackup.classList.add('ok');
                    setTimeout(function(){
                        botonBackup.textContent='backup';
                        botonBackup.classList.remove('ok');
                    },5000)
                }catch(err){
                    console.log(err.message);
                    botonBackup.textContent='no se pudo realizar el backup'
                    botonBackup.classList.add('danger');
                    setTimeout(function(){
                        botonBackup.textContent='backup';
                        botonBackup.classList.remove('danger');
                    },5000)
                    throw err;
                }
            }
            if(!addrParams.up.imprimir){
                layout.appendChild(tablaCuotas);
                layout.appendChild(html.div([botonBackup," ",botonDevolverTodo, " ", divClave]).create());
            }
            var rolVisto={
                encuestador:false,
                recuperador:false,
                supervisor:false,
            };
            var puedeAbrir={
                encuestador:true,
                recuperador:true,
                '-':true
            }
            hdr.encuestas.forEach(function(encuesta){
                rolVisto[encuesta.carga_rol||'-']=true;
            })
            for (var esteRol of Object.keys(rolVisto)){
              if(rolVisto[esteRol]){
                var titulo=html.div({class:"hdr-eder-titulo"}).create();
                hdr.personal = hdr.personal || {persona:'', nombre:'', apellido:''};
                hdr.fechaCarga = bestGlobals.date.today();
                titulo.textContent="Hoja de ruta, " +(esteRol||'')+ " "+hdr.personal.persona+ " "+hdr.personal.nombre+' '+hdr.personal.apellido+
                    ". Carga "+(hdr.fechaCarga instanceof Date? hdr.fechaCarga : bestGlobals.date.iso(hdr.fechaCarga)).toLocaleDateString();
                layout.appendChild(titulo);
                var tabla = html.table(
                    [html.tr(
                        likeAr(hdr.encuestas[0]).map(function(_,name){
                            return html.th({"hdr-name":name},name);
                        }).array().concat([
                            addrParams.up.imprimir?null:html.th("consistir"),
                        ])
                    )].concat(
                        arrayFlat(hdr.encuestas.filter(function(encuesta){
                            return (encuesta.carga_rol||'-') == esteRol;
                        }).map(function(encuesta,i){
                            var botonDevolverEncuesta  = html.button('enviar').create();
                            var botonConsistirEncuesta;
                            if(puedeAbrir[esteRol] && !addrParams.up.imprimir){
                                botonConsistirEncuesta = html.button({disabled:true}, 'consistir').create();
                                botonConsistirEncuesta.onclick=function(){
                                    irAConsistir({id_caso:encuesta.id_caso})
                                }
                                setTimeout(function(){
                                    var encuestaData = localStorageLeerEncuesta(encuesta.id_caso)
                                    if(encuestaData){
                                        botonConsistirEncuesta.disabled=!encuestaData.entrea;
                                    }
                                }, i*50)
                            }
                            return [
                                html.tr({'id-caso':encuesta.id_caso},
                                    likeAr(encuesta).map(function(value, name){
                                        return html.td({"hdr-name":name},value);
                                    }).array().concat([
                                        html.td([botonConsistirEncuesta]),
                                        //provisoriamente deshabilitamos el enviar de cada encuesta (queda habilitado el "enviar todo")
                                        // html.td([botonDevolverEncuesta ]),
                                    ])
                                ),
                                encuesta.obs_total?html.tr([html.td({class:'hdr-observaciones'}),html.td({class:'hdr-observaciones', colspan:99}, encuesta.obs_total)]):null
                            ]
                        }))
                    )
                ).create();    
                layout.appendChild(tabla);
                var selectedTr;
                for(let tr of tabla.rows){
                    if(puedeAbrir[esteRol]){
                        tr.onclick=function(event:Event){
                            if(selectedTr || event.target.tagName=='BUTTON'){
                                return
                            }
                            var yaDescargado = <boolean>JSON.parse(my.getLocalStorage('descargadoTodo'));           
                            // if (!json.parse(localstorage(tr.getAttribute('operativo')+'_survey_'+tr.getAttribute('id-caso')).descargado)) {
                            if (!yaDescargado) {
                                tr.setAttribute('fila-elegida','1')
                                selectedTr=tr;
                                cargarCaso(tr.getAttribute('id-caso'), layout);
                                tr.parentNode.setAttribute('tiene-fila-elegida','1')
                                var filas=document.querySelectorAll('[fila-elegida]');
                                Array.prototype.forEach.call(filas,function(otroTr:HTMLElement){
                                    if(otroTr!==tr){
                                        otroTr.removeAttribute('fila-elegida');
                                    }
                                })
                            }else{
                                alertPromise('Las encuestas ya fueron enviadas');
                            }
                        }
                    }
                }
              }
            }
            if(addrParams.up.imprimir){
                window.print(); 
            }
        }else{
            layout.textContent='No hay encuestas en la hoja de ruta';
        }
    }
}

var destinosConsistencias:{destino:string, fuentes:<T>(encuestaData:T)=>{fuente:T, pk:any}[]}=[{
    destino:'hogar',
    fuentes:function(encuestaData){
        return [{fuente:encuestaData, pk:{enc:encuestaData.id_caso}}]
    }
},{
    destino:'annios_personas',
    fuentes:function(encuestaData):{fuente:{},pk:{}}[]{
        return encuestaData.persona_seleccionada.annios_personas.map(function(ap){
            ap.persona=encuestaData.persona_seleccionada;
            ap.hogar=encuestaData;
            return {fuente:ap, pk:{enc:encuestaData.id_caso, persona:ap.persona.p0, edad:ap.edad, año:ap.annio}}
        })
    }
},{
    destino:'personas',
    fuentes:function(encuestaData):{fuente:{},pk:{}}[]{
        return encuestaData.personas.map(function(persona){
            persona.hogar=encuestaData;
            return {fuente:persona, pk:{enc:encuestaData.id_caso, persona:persona.p0}}
        })
    }
}];

function arrayLast<T, U>(a:T[], f:(x:T)=>U):U|null{
    var i=a.length;
    while(i-- ){
        var v=f(a[i]);
        if(v){ return v; }
    }
    return null;
}

myOwn.wScreens.carga_recepcionista={
    parameters:[
        {name:'operativo', typeName:'text'   , defaultValue:'eder2019'},
        {name:'persona'  , typeName:'integer', references:'personal'},
        {name:'fecha'    , typeName:'date'   },
    ],
    mainAction:async function(params,divResult){
        return Promise.resolve().then(async function(){
            if (!(my.config.useragent.isMobile ||my.getLocalStorage('emular_dm')=='true')) {
                var err='Se dispone a cargar en una PC! La carga se debe realizar desde un dispositivo móvil! ';
                divResult.textContent=err;
                divResult.classList.add('danger');
                throw new Error(err);
            }            
            let faltaDescargar = my.getLocalStorage('descargadoTodo')=='false';
            if (faltaDescargar){
                return Promise.resolve().then(function(){
                    var err='Descargue las encuestas desde la hoja de ruta antes de cargar nuevas';
                    divResult.textContent=err;
                    divResult.classList.add('danger');
                    throw new Error(err);
                })
            }else {
                try{
                    var res = await myOwn.ajax.dispositivo_cargar(params);
                    if(!res.casos || !res.casos.length){
                        throw new Error('esa carga no tiene encuestas asignadas');
                    }
                    var hdrAnterior = JSON.parse(my.getLocalStorage('eder2019_hdr'));
                    if(hdrAnterior){
                        hdrAnterior.casos.forEach(function(caso){
                            my.removeLocalStorage(params.operativo+'_survey_'+caso.id_caso,JSON.stringify(caso.datos_caso));
                        })
                    }
                    return myOwn.wScreens.proc.result.ls_hdr_cargar(res,divResult)
                }catch(err){
                    divResult.appendChild(html.p({class:'danger'},err.message).create());
                    throw err;
                }
            }
        })
    }
}

myOwn.wScreens.acceso_encuestador={
    parameters:[
        {name:'operativo', typeName:'text'   , defaultValue:'eder2019'},
        {name:'enc'      , typeName:'text'   }
    ],
    mainAction:async function(params,divResult){
        return Promise.resolve().then(async function(){
            try{
                if (my.config.useragent.isMobile){
                    throw new Error('Esta función está disponible solo para PC!');
                }            
            
                // var res = await myOwn.ajax.acceso_encuestador(params);
                var rowTem = await my.ajax.table_data({table:'tem',
                    fixedFields:[
                        {fieldName:'operativo', value:params.operativo},
                        {fieldName:'enc'      , value:params.enc      },
                    ]
                });
                let encuesta = rowTem[0];
                if (! encuesta.estado.includes('descargado')){ // TODO falta ajustar la condicion
                    throw new Error('No es posible abrir la encuesta '+params.enc + ' porque no está descargada');
                }

                let personalLogueado = myOwn.personalData.find(p=>p.usuario == my.config.username);

                if (!personalLogueado || encuesta.carga_persona !== personalLogueado.persona){
                    throw new Error('Solo puede acceder a encuestas del usuario logueado');
                }

                await myOwn.wScreens.editarEncuesta.mainAction({...params, hogar: 1});
            } catch(err){
                divResult.appendChild(html.p({class:'danger'},err.message).create());
                throw err;
            }                           
        })
    }
}

myOwn.wScreens.consistir=function(addrParams){
    let mainLayout = document.getElementById('main_layout')!;
    mainLayout.innerHTML="";
    var layout=html.div({class:"inconsistencias-eder"}).create();
    mainLayout.appendChild(layout);
    var encuestaData = localStorageLeerEncuesta(addrParams.id_caso)
    var h=encuestaData;
    h.personas_informadas = h.personas.filter(p=>p.p1 || p.p2 || p.p3a).length;
    h.persona_seleccionada = h.personas[h.m_selec-1];
    if(h.persona_seleccionada){
        h.ultimo_2_3 = arrayLast(h.persona_seleccionada.annios_personas,ap=>ap.eder2_3);
    }
    var head = html.h2([
        html.span("inconsistencias de encuesta "), html.span(addrParams.id_caso)
    ]).create();
    layout.appendChild(head);
    agregarBotonesVolverHdr();
    destinosConsistencias.forEach(function(destino){
        layout.appendChild(html.table(
            arrayFlat(
                destino.fuentes(encuestaData).map(function(fuente){
                    return consistenciasCliente.map(function(pauta){
                        if(pauta.destino == destino.destino && pauta.fun(fuente.fuente, encuestaData)){
                            return html.tr(
                                [
                                    html.td(pauta.label), 
                                    html.td(JSON.stringify(fuente.pk))
                                ].concat(pauta.variables.raiz.concat(pauta.varname||null).map(function(n){ 
                                    return n in fuente.fuente?html.td([
                                        html.span({class:'inconsistencia-var'},n),
                                        html.span({class:'inconsistencia-valor'},fuente.fuente[n])
                                    ]):null;
                                }))
                            )
                        }else{
                            return null;
                        }
                    }).filter(x=>x)
                })
            )
        ).create());
    })
}
/*
var appCache = window.applicationCache;
appCache.addEventListener('downloading', async function(e) {
    var layout = await awiatForCacheLayout;
    layout.insertBefore(
        html.p({id:'cache-status', class:'warning'},[
            html.img({src:'img/loading16.gif'}).create(),
            'descargando aplicación, por favor no desconecte el ipad'
        ]).create(), 
        layout.firstChild
    );
}, false);
appCache.addEventListener('error', async function(e) {
    if(appCache.status!=1){
        var layout = await awiatForCacheLayout;
        var texto=document.createElement('div');
        texto.textContent='procediendo';
        layout.appendChild(texto);
    }
}, false);
*/
function cacheReady(){
    AjaxBestPromise.get({
        url:'ext/app.manifest',
        data:{}
    }).then(function(result){
        my.setLocalStorage('app-cache-version',result.split('\n')[1]);
        setTimeout(function(){
            var cacheStatusElement = document.getElementById('cache-status');
            if(!cacheStatusElement){
                var mainLayout = document.getElementById('main_layout');
                cacheStatusElement = html.p({id:'cache-status'}).create();
                mainLayout.insertBefore(cacheStatusElement, mainLayout.firstChild);
            }
            setTimeout(function(){
                cacheStatusElement.classList.add('ok')
                cacheStatusElement.textContent='aplicación actualizada, puede desconectar el ipad';
                setTimeout(function(){
                    cacheStatusElement.style.display='none';
                }, 5000);
                setTimeout(function(){
                    location.reload();
                },2000)
            }, 5000);
        },500)
    });
}/*
appCache.addEventListener('updateready', function (e) {
    console.log("actualiza cache");
    if (appCache.status == appCache.UPDATEREADY) {
        console.log("swap cache");
        appCache.swapCache()
    }
    cacheReady()
}, false);
appCache.addEventListener('cached', function() {
    console.log("cachea primera vez");
    cacheReady()
}, false );*/
var awiatForCacheLayout = async function prepareLayoutForChace(){
    await new Promise(function(resolve, _reject){
        window.addEventListener('load',resolve);
    });
    var layout:HTMLDivElement=(document.getElementById('main_layout')||document.createElement('div')) as HTMLDivElement;
    if(!layout.id){
        layout.id='cache_layout';
        document.body.appendChild(layout);
    }
    return layout;
}();
async function displayWhenReady(message, type, message2, enOtroRenglon){
    var layout = await awiatForCacheLayout;
    var texto:HTMLDivElement|null = layout.firstElementChild as HTMLDivElement;
    if(texto == null){
        texto=document.createElement('div');
        layout.appendChild(texto);
    }else if(enOtroRenglon){
        texto=document.createElement('div');
        layout.insertBefore(texto,layout.firstElementChild);
    }
    texto.className='log_manifest';
    texto.textContent=message;
    if(type!='progress'){
        var texto2=document.createElement('span');
        texto2.className='mensaje_alerta';
        texto2.textContent=' '+message2;
        texto.appendChild(texto2);
    }

}
async function mostrarComoCachea(){
    var cacheStatusValues = [
        /* 0 */ 'uncached',
        /* 1 */ 'idle',
        /* 2 */ 'checking',
        /* 3 */ 'downloading',
        /* 4 */ 'updateready',
        /* 5 */ 'obsolete',
    ];
    var cachear={
        checking:{},
        downloading:{},
        error:{},
        noupdate:{},
        obsolete:{},
        progress:{},
        // updateready:{},
    }
    for(var que_cachear in cachear){
        var message_ant:string;
        window.applicationCache.addEventListener(que_cachear, function(e) {
            var online, status, type, message;
            online = (navigator.onLine) ? 'sí' : 'no';
            status = cacheStatusValues[window.applicationCache.status];
            type = e.type;
            message = 'online: ' + online;
            message+= ', evento: ' + type;
            message+= ', estado: ' + status;
            var message_ok = 'online: sí, evento: progress, estado: downloading';
            var enOtroRenglon = message!==message_ok || message_ant!==message_ok;
            message_ant=message;
            if (type == 'error' && navigator.onLine) {
                message+= ' (!!)';
            }
            if(type=='progress'){
                message+=' '+e.loaded+'/'+e.total;
            }
            displayWhenReady(message, type, (e.message||e.url||'!'),enOtroRenglon)
        }, false);
    }
}

var grid2:any;

myOwn.wScreens.asignacion_recepcion={
    parameters:[
        {name:'semana'        ,grilla:1, typeName:'integer'                  , references:'semanas' },
        {name:'lote'          ,grilla:1, typeName:'integer'                  , references:'lotes'   },
        {name:'carga_rol'     ,grilla:2, typeName:'text'    , label:'rol'    , references:'roles'   },
        {name:'carga_persona' ,grilla:2, typeName:'integer' , label:'persona', references:'personal'},
        {name:'carga_fecha'   ,grilla:2, typeName:'date'    , label:'fecha'  },
    ],
    proceedLabel:'buscar',
    mainAction:async function(params:any,divResult:HTMLElement){
        var my=myOwn;
        if(!params.semana && !params.lote){
            divResult.textContent='falta ingresar semana y/o lote.';
        }else if(!params.carga_persona || !params.carga_fecha || !params.carga_rol){
            divResult.textContent='falta ingresar rol, persona y fecha.';
        }else{
            var {semana, lote, carga_rol, ...params2} = params;
            var params1 = {semana, lote};
            var gridDiv = html.div().create();
            var gridResult = html.div().create();
            var hdrDiv = html.div({class:['solo-para-imprimir','hdr-eder']}).create();
            var buttonImprimir=my.createForkeableButton({w:'hdr',up:{imprimir:true, persona:params.carga_persona, fecha:params.carga_fecha}},{label:'imprimir'});
            divResult.appendChild(buttonImprimir);
            var capturePrint=async function(e){
                if(e.ctrlKey && e.keyCode == 80){
                    e.preventDefault();
                    window.location = buttonImprimir.href;
                }
            };
            window.onkeydown=capturePrint
            window.onkeyup=capturePrint
            window.onkeypress=capturePrint
            divResult.appendChild(gridDiv);
            divResult.appendChild(html.br().create());
            divResult.appendChild(gridResult);
            divResult.appendChild(hdrDiv);
            var fixedFields:{fieldName: string, value: any}[] = [];
            likeAr(params1).forEach(function(value:any, attrName:string){
                if(value!=null){
                    fixedFields.push({fieldName: attrName, value: value});
                }
            });
            var grid=my.tableGrid('tem_seleccionable',gridDiv,{tableDef:{
                //hiddenColumns:[],
            }, fixedFields:fixedFields});
            grid.screenParams=params;
            var fixedFieldsResult:{fieldName: string, value: any}[] = [];
            likeAr(params2).forEach(function(value:any, attrName:string){
                fixedFieldsResult.push({fieldName: attrName, value: value});
            });
            grid2=my.tableGrid('tem',gridResult,{tableDef:{
                title:'asignación',
                name:'Asignación',
                //hiddenColumns:[],
            }, fixedFields:fixedFieldsResult});
            await grid.waitForReady();
            await grid2.waitForReady();
            function desplegarHDR(){
                hdrDiv.innerHTML="";
                var campos=['enc','cohorte','sexo','zona','cnombre','nrocatastral','piso','cuerpo','departamento','habitacion','barrio'];
                var tabla = html.table(
                    [html.tr(
                        campos.map(function(name){
                            return html.th(name);
                        })
                    )].concat(
                        arrayFlat(grid2.depots.filter(function(depot:myOwn.Depot){
                            return depot.row.cnombre != 'PRUEBA' //HACKAZO para que no imprima encuestas de prueba
                        }).map(function(depot:myOwn.Depot){
                            return [
                                html.tr(
                                    campos.map(function(campo){
                                        var value = depot.row[campo];
                                        return html.td((value||'').toString());
                                    })
                                ),
                                depot.row.obs?html.tr([html.td({class:'hdr-observaciones'}),html.td({class:'hdr-observaciones', colspan:99}, depot.row.obs)]):null,
                                depot.row.telefonos?html.tr([html.td({class:'hdr-telefonos'}),html.td({class:'hdr-telefonos', colspan:99}, depot.row.telefonos)]):null,
                                depot.row.seleccionado?html.tr([html.td({class:'hdr-seleccionado'}),html.td({class:'hdr-seleccionado', colspan:99}, depot.row.seleccionado)]):null
                            ]
                        }))
                    )
                ).create();
                hdrDiv.appendChild(tabla);
            }
            desplegarHDR();
            grid.dom.main.addEventListener('savedRowOk',async function(){
                await bestGlobals.sleep(500);
                await grid2.refresh();
                desplegarHDR();
            });
        }
    }
}

myOwn.clientSides.seleccionarCaso={
    prepare: function(depot, fieldName){
        var grid = depot.manager;
        var params = grid.screenParams;
        let rowCtrl = depot.rowControls;
        async function updateFunc(depot, fieldName){
            const {operativo, enc} = depot.row;
            if(rowCtrl.seleccionar.getTypedValue()){
                await my.ajax.asignar_caso({operativo, enc, nuevo_rol:params.carga_rol});
                rowCtrl.carga_persona.setTypedValue(params.carga_persona, true);
                rowCtrl.carga_rol.setTypedValue(params.carga_rol, true);
                rowCtrl.carga_fecha.setTypedValue(params.carga_fecha, true);
            } else {
                //blanquear campos
                if (rowCtrl.estados__tipo_estado && rowCtrl.estados__tipo_estado.getTypedValue() == 'asignado'){
                    await my.ajax.des_asignar_estado({operativo, enc});
                }
                rowCtrl.carga_persona.setTypedValue(null, true);
                rowCtrl.carga_rol.setTypedValue(null, true);
                rowCtrl.carga_fecha.setTypedValue(null, true);
            }
            await grid.retrieveRowAndRefresh(depot);
        }
        rowCtrl.seleccionar.addEventListener('update', function(){updateFunc(depot, fieldName)});
    },
    update: function(depot, fieldName){
        var grid = depot.manager;
        var value = grid.screenParams.carga_rol == depot.row.carga_rol &&
            grid.screenParams.carga_persona == depot.row.carga_persona &&
            bestGlobals.sameValue(grid.screenParams.carga_fecha, depot.row.carga_fecha);
        value=value?value:null;
        depot.rowControls[fieldName].setTypedValue(value);
    }
}

// myOwn.clientSides.verificarCaso={
//     prepare: function(depot, fieldName){
//         var grid = depot.manager;
//         async function updateFunc(depot, fieldName){
//             let procParams = {operativo:depot.row.operativo, enc:depot.row.enc, rol:depot.row.carga_rol};
//             if(depot.rowControls.verificar.getTypedValue()){
//                 await myOwn.ajax.verificar_encuesta(procParams);
//             }else{
//                 await myOwn.ajax.desverificar_encuesta(procParams);
//             }
//             await bestGlobals.sleep(500);
//             //await grid.refresh();
//             await grid.retrieveRowAndRefresh(depot);
//         }
//         depot.rowControls.verificar.addEventListener('update', function(){updateFunc(depot, fieldName)});
//     },
//     update: async function(depot, fieldName){
//         //cuando pasa por primera vez chequeo
//         let value = depot.row.estados__tipo_estado;
//         value = !!(value && value == 'verificado') || null;
//         depot.rowControls[fieldName].setTypedValue(value);
//     }
// }

myOwn.clientSides.verificarCaso={
    prepare: getPrepareFunction('verificar_caso', 'verificar'),
    update: getUpdateFunction('verificado')
}

myOwn.clientSides.finalizarCampo={
    prepare: getPrepareFunction('finalizar_campo'),
    update: getUpdateFunction('fin_de_campo')
}

myOwn.clientSides.pasarAProcesamiento={
    prepare: getPrepareFunction('pasar_a_procesamiento', 'procesamiento'),
    update: getUpdateFunction('procesamiento')
}

function getPrepareFunction(nombreAccion:string, nombreColumna?:string): (depot: myOwn.Depot, fieldName: string) => void {
    return function (depot, fieldName) {
        depot.rowControls[fieldName].addEventListener('update', function () { updateFunc(depot, fieldName,nombreAccion, nombreColumna); });
    };
}

function getUpdateFunction(nombreEstado:string):(depot: myOwn.Depot, fieldName: string) => void{
    //función que cuando pasa por primera vez chequea si tiene que poner si, no o null en la celda
    return async function (depot, fieldName) {
        // cuando no tiene tipo de estado se usa estado
        let value = depot.row.estados__tipo_estado || depot.row.estado;
        value = !!(value && value == nombreEstado) || null;
        depot.rowControls[fieldName].setTypedValue(value);
    };
}

async function updateFunc(depot:myOwn.Depot, fieldName:string,nombreAccion:string, nombreColumna?:string) {
    var grid = depot.manager;
    let procParams = { operativo: depot.row.operativo, enc: depot.row.enc, rol: depot.row.carga_rol };
    if (depot.rowControls[nombreColumna || nombreAccion].getTypedValue()) {
        await myOwn.ajax[nombreAccion](procParams);
    }
    else {
        await myOwn.ajax['deshacer_'+nombreAccion](procParams);
    }
    await bestGlobals.sleep(500);
    //await grid.refresh();
    await grid.retrieveRowAndRefresh(depot);
}

//mostrarComoCachea();

myOwn.autoSetupFunctions.push(
    async function getReferences(){
        if(my.config.config['background-img']){
            document.body.style.backgroundImage='url("'+my.path.img+my.config.config['background-img']+'")';
        }
        if(myOwn.offline && myOwn.offline.mode){
            TypedControls.showLupa=false;
        }else{
            myOwn.getReference('semanas');
            myOwn.getReference('lotes');
            myOwn.getReference('personal');
            myOwn.getReference('roles');
            TypedControls.showLupa=0.5;

            myOwn.personalData = await myOwn.references.personal.dataReady;
        }
        
    }
);

myOwn.clientSides.mios={
    update: true,
    prepare: function(depot, fieldName){
        depot.row[fieldName]=true;
        depot.rowControls[fieldName].setTypedValue(true);
        depot.rowControls[fieldName].addEventListener('update', function(){
            depot.row[fieldName]=depot.rowControls[fieldName].getTypedValue();
            depot.detailControls.cargas.divDetail=null;
        });
    }
}

myOwn.wScreens.limpiar_ipad=function(addrParams){
    /*
    parameters:[
        {name:'operativo', typeName:'text' , defaultValue:'eder2019'},
        {name:'borrar'   , typeName:'text'   },
    ],
    
    mainAction:async function(params,divResult){
    */ 
    let mainLayout= document.getElementById('main_layout');
    mainLayout.innerHTML="";
    var limpiaInput=html.td({id:'limpiaInput',style:'min-width:70px', "typed-controls-direct-input":"true",
        contenteditable:true, "type-align":"left"}).create();
    TypedControls.adaptElement(limpiaInput,{typeName:'text'});    
    var buttonLimpiar=html.button({id:'limpiarBoton'},'limpiar' ).create();
    buttonLimpiar.onclick=function(){
        if (limpiaInput.getTypedValue()==='borrar'){
            my.removelocalStorage(my.config.config.operativo+'_hdr');
            my.removelocalStorage('descargadoTodo');
            return alertPromise('Confirmado! Borró la Hoja de ruta del dispositivo!')
        } else {
            return alertPromise('Decidió NO borrar carga actual!')
        }    
    };
    mainLayout.appendChild(
        html.div([
            html.div('operativo : '+ my.config.config.operativo),
            html.div('     '),
            html.div('Use esta opción cuando no pueda realizar la carga en este ipad y ya corroboró que los datos que contiene el ipad se pueden desechar.'),
            html.table({class:'table-param-screen'},[
                html.tr([
                    html.td("Indique si desea borrar el dispositivo"), limpiaInput, html.td({style:'min-width:60px'})
                ]),
                html.tr([
                    html.td(), html.td([buttonLimpiar]), 
                ])
            ]),
        ]).create()
    );
    /*
    return promptPromise('Indique si desea borrar la carga actual',{
            underElement:limpiarBoton
    }).then(function(text){
        if (text=='borrar'){
            //my.removeLocaStorage(my.config.config.operativo+'hdr');
            //my.removeLocalStorage('descargadoTodo');
            return alertPromise('Confirmado! Borrar la hoja de ruta del Localstorage!')
        } else {
            return alertPromise('Decidió No borrar carga actual!')
        }    
    }).catch(function(err){
        //if(!dialogPromise){
            return alertPromise(err.message);
        //}
    });
    */
}