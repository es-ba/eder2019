"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function sexo(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'sexo',
        elementName: 'sexo',
        editable: admin,
        fields: [
            { name: "sexo"        , typeName: "text" },
            { name: "descripcion" , typeName: "text" },
        ],
        primaryKey: ['sexo'],
        detailTables: [
            {table:'cuotas', fields:['sexo'], abr:'C'}
        ],
    };
}
