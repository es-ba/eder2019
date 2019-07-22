"use strict";
                
import {TableDefinition, TableContext} from "backend-plus";

export function tem(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isCoordinador=context.user.rol==='coordinador';
    var isSubCoordinador=context.user.rol==='subcoordinador';
    var isRecepcionista=context.user.rol==='recepcionista';
    var isSupervisor=context.user.rol==='supervisor';
    return {
    "name": "tem",
    editable: isAdmin || isCoordinador || isSubCoordinador,
    "fields": [
        {
            "name": "operativo",
            "editable": false,
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "enc",  //consulta se reemplaza por enc (integer)? 
            "editable": false,
            "typeName": "text",
            "nullable": false
        },
        {
            "name": "cant_hogares",
            "editable": false,
            "typeName": 'integer',
            "nullable": false,
            "defaultValue": 1
        },
        { name: "ver", typeName: 'text'    , clientSide:'verCaso', editable:false },
        {
            "name": "lote",
            "typeName": "integer",
            editable: isAdmin,
            "nullable":false
        },
        {
            "name": "semana", //nullable false
            "typeName": "integer"
        },
        {
            "name": "carga_rol",
            editable: isAdmin,
            "typeName": "text"
        },
        {
            "name": "carga_persona",
            editable: isAdmin,
            "typeName": "integer"
        },
        {
            "name": "carga_fecha",
            editable: isAdmin,
            "typeName": "date"
        },
        {
            "name": "dispositivo",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "estado",
            "editable": false,
            "typeName": "text"
        },
        {name:'cod_enc'       , typeName:'bigint' ,editable:false    },
        {name:'cod_recu'      , typeName:'bigint' ,editable:false    },
        {name:'cod_sup'       , typeName:'bigint' ,editable:false    },
        { name:'rea'          , typeName:'bigint' ,editable:false    },
        { name:'norea'        , typeName:'text'   ,editable:false    },
        { name:'rea_p'        , typeName:'bigint' ,editable:false      },
        { name:'norea_p'      , typeName:'text'   ,editable:false    },
        { name:'cant_p'       , typeName:'bigint' ,editable:false      },
        { name:'sexo_sel'     , typeName:'text'   ,editable:false    },
        { name:'cohorte_sel'  , typeName:'text'   ,editable:false    },        
        {name: "verificar"    , typeName:'boolean',editable:true, inTable:false, clientSide:'verificarCaso'},
        {
            "name": "cohorte",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "sexo",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "zona",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "periodicidad",
            "editable": false,
            "typeName": "text"
            ,visible: false
        },
        {
            "name": "participacion",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "reserva",
            "editable": false,
            "typeName": "text"
            ,visible: false
        },
        {
            "name": "areaup",
            "editable": false,
            "typeName": "text"  //nullable por dominio 5
            ,visible: false
        },
        {
            "name": "rotacion_etoi",
            "editable": false,
            "typeName": "integer" 
            ,visible: false
        },
        {
            "name": "rotacion_eah",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "trimestre",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "procedencia",
            "editable": false,
            "typeName": "text" 
            ,visible: false
        },
        {
            "name": "tipoviviendaparticular",
            "editable": false,
            "typeName": "text"
            ,visible: false
        },
        {
            "name": "sel_etoi_villa",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "marco",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "codpos",
            "editable": false,
            "typeName": "integer"
        },
        {
            "name": "area",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "comuna",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "dominio",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "estrato_ing",
            "editable": false,
            "typeName": "integer"
            ,visible: false
        },
        {
            "name": "fraccion",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "radio",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "manzana",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "clado",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "id_marco",
            "editable": false,
            "typeName": "bigint",
            "nullable": false  
        },
        {
            "name": "ccodigo",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "cnombre",
            "editable": false,
            "typeName": "text",
            "nullable": false  
        },
        {
            "name": "nrocatastral",
            "editable": false,
            "typeName": "integer",
            "nullable": false  
        },
        {
            "name": "piso",
            "editable": false,
            "typeName": "text" 
        },
        {
            "name": "cuerpo",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "departamento",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "habitacion",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "barrio",
            "editable": false,
            "typeName": "text"
        },
        {
            "name": "obs",
            "editable": false,
            "typeName": "text"
        },
        {name:'result_sup', typeName:'text' ,editable: isRecepcionista || isCoordinador || isSubCoordinador },
        {name:'obs_sup'   , typeName:'text' ,editable: isSupervisor || isRecepcionista     },
        {name:'obs_coor'  , typeName:'text' ,editable: isCoordinador || isSubCoordinador   },
        {
            "name": "telefonos",
            "editable": false,
            "typeName": "text",
            visible: false,
            inTable: false
        },
        {
            "name": "seleccionado",
            "editable": false,
            "typeName": "text",
            visible: false,
            inTable: false
        },
    ],
    hiddenColumns:['estados__nombre', 'estados__orden', 'estados__rol', 'estados__tipo_estado', 'estados__editable'],
    "primaryKey": [
        "operativo",
        "enc"
    ],
    foreignKeys:[
        {references:'cohortes', fields:['cohorte']},
        {references:'zonas'   , fields:['zona'   ]},
        {references:'sexo'    , fields:['sexo'   ]},
        {references:'estados' , fields:['estado' ], displayAllFields:true},
        {references:'personal' , fields:[{source:'carga_persona', target:'persona'}]},
        {references:'personal_rol' , fields:[{source:'carga_persona', target:'persona'},{source:'carga_rol', target:'rol'}], alias:'pertem', displayFields:[]},
        {references:'personal' , fields:[{source:'cod_enc', target:'persona'}], alias:'tem per_enc', displayFields:[]},
        {references:'personal' , fields:[{source:'cod_recu', target:'persona'}], alias:'tem per_recu', displayFields:[]},
        {references:'personal' , fields:[{source:'cod_sup', target:'persona'}], alias:'tem per_sup', displayFields:[]},
    ], 
    "detailTables": [
        {
            "table": "hogares",
            "fields": [
                "operativo",
                "enc"
            ],
            "abr": "h"
        }
    ],
    sql:{
        isTable: true,
        from:`
            (select *, 
                nullif((select string_agg(CASE when telefono_fijo is not null then 'h'||hogar || ' tel: '|| telefono_fijo else '' end || CASE when telefono_movil is not null then ',h'||hogar ||  ' cel: '|| telefono_movil else '' end, ' | ') from hogares where operativo= t.operativo and enc=t.enc group by operativo, enc),'') as telefonos,
                nullif((select string_agg('h'||hogar || ' ' || ti2,', ') from personas where operativo= t.operativo and enc=t.enc group by operativo, enc),'')as seleccionado 
                from tem t
            )
        `, 
        postCreateSqls:`
            create index "lote 4 tem IDX" ON tem (lote);
            create index "semana 4 tem IDX" ON tem (semana);
            CREATE TRIGGER tem_cod_per_trg before UPDATE OF carga_rol, carga_persona  ON eder.tem FOR EACH ROW  EXECUTE PROCEDURE eder.tem_cod_per_trg();
        `
    }
};
}
