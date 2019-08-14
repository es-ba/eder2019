"use strict";

import { AppBackend, emergeAppMetaEnc, emergeAppOperativos, emergeAppRelEnc } from "meta-enc";
import { emergeAppConsistencias, emergeAppDatosExt, emergeAppProcesamiento, emergeAppVarCal, OperativoGenerator, comunSquemaWhiteList } from "procesamiento";
import { emergeAppEder } from "./app-eder";

OperativoGenerator.mainTD = 'tem';
OperativoGenerator.mainTDPK = 'enc'; // TODO: hacer esto dinámico en paquete consistencias
//TODO: solucionar redundancia en el manejo de Tablas de datos/relaciones/unidad de analisis/array en server-app.ts
OperativoGenerator.orderedIngresoTDNames = [
    OperativoGenerator.mainTD, 'tem_calculada',
    'hogares','hogares_calculada', 
    'personas', 'personas_calculada', 
    'visitas_hogar', 'visitas_hogar_calculada',
    'conyuges', 'conyuges_calculada',
    'hijos', 'hijos_calculada',
    'visitas_personas', 'visitas_personas_calculada',
    'annios_personas', 'annios_personas_calculada',
    'annios_conyuges', 'annios_conyuges_calculada',
    'annios_hijos', 'annios_hijos_calculada',
];
OperativoGenerator.orderedReferencialesTDNames = ['sexo', 'zonas', 'personal', 'cohortes', 'cuotas'];

comunSquemaWhiteList.push(...['con_dato', 'sin_dato', 'nsnc'])

var AppEder = emergeAppEder(
    emergeAppProcesamiento(
        emergeAppConsistencias(
            emergeAppDatosExt(
                emergeAppMetaEnc(
                    emergeAppRelEnc(
                        emergeAppVarCal(
                            emergeAppOperativos(AppBackend)
                        )
                    )
                )
            )
        )
    )
);

new AppEder().start();