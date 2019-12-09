"use strict";

import { AppBackend, emergeAppMetaEnc, emergeAppOperativos, emergeAppRelEnc } from "meta-enc";
import { emergeAppConsistencias, emergeAppDatosExt, emergeAppProcesamiento, emergeAppVarCal, OperativoGenerator, comunSquemaWhiteList } from "procesamiento";
import { emergeAppEder } from "./app-eder";

OperativoGenerator.mainTD = 'tem';
OperativoGenerator.mainTDPK = 'enc'; // TODO: hacer esto dinámico en paquete consistencias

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