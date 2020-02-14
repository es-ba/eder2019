export const defConfig=`
server:
  port: 3039
  base-url: /eder
  session-store: memory-saved
db:
  motor: postgresql
  host: localhost
  database: eder2019_db
  schema: eder
  user: eder_user
  search_path: 
  - eder
  - comun
install:
  table-data-dir: ./install/init_tabs
  dump:
    db:
      owner: eder_owner
      apply-generic-user-replaces: true
      user4special-scripts: eder_admin
      owner4special-scripts: eder_owner
    admin-can-create-tables: true
    enances: inline
    skip-content: true
    scripts:
      prepare:
      - ../node_modules/operativos/install/rel_tabla_relacionada.sql
      - esquema_comun.sql
      - ../node_modules/meta-enc/install/prepare.sql
      - ../node_modules/varcal/install/wrappers.sql
      - ../node_modules/operativos/install/sql2tabla_datos.sql
      - ../node_modules/meta-enc/install/complete_variables.sql
      - ../node_modules/last-agg/bin/create_last_agg.sql
      - tem_cod_per_trg.sql
      post-adapt: 
      - para-install.sql
      - ../node_modules/pg-triggers/lib/recreate-his.sql
      - ../node_modules/pg-triggers/lib/table-changes.sql
      - ../node_modules/pg-triggers/lib/function-changes-trg.sql
      - ../node_modules/pg-triggers/lib/enance.sql
      - ../node_modules/datos-ext/install/controlar_modificacion_estructura_cerrada.sql
      - ../node_modules/varcal/install/wrappers.sql
      - ../node_modules/meta-enc/install/casilleros_orden_total_fun.sql
      - ../node_modules/meta-enc/install/casilleros_jerarquizados_fun.sql
      - ../node_modules/consistencias/install/try_sql.sql
      - esquema_dbo.sql 
      - varcal_manual.sql
      - desintegrarpk.sql
      - ../node_modules/consistencias/install/update_var_names.sql
      - actualizar_inconvar.sql
      - agregar_adjunto_carto_trg
      - estados_permisos_trg.sql
      - proximo_estado_posible.sql
      - sincronizacion_tem.sql
      - tem_estados_trg.sql
login:
  plus:
    maxAge-5-sec: 5000    
    maxAge: 864000000
    maxAge-10-day: 864000000
    allowHttpLogin: true
    fileStore: false
    skipCheckAlreadyLoggedIn: true
    loginForm:
      formTitle: EDER 2019
      usernameLabel: usuario
      passwordLabel: clave
      buttonLabel: entrar
      formImg: img/login-lock-icon.png
    chPassForm:
      usernameLabel: usuario
      oldPasswordLabel: clave anterior
      newPasswordLabel: nueva clave
      repPasswordLabel: repetir nueva clave
      buttonLabel: Cambiar
      formTitle: Cambio de clave
  messages:
    userOrPassFail: el nombre de usuario no existe o la clave no corresponde
    lockedFail: el usuario se encuentra bloqueado
    inactiveFail: es usuario está marcado como inactivo
client-setup:
  title: EDER 2019
  cursors: true
  lang: es
  menu: true
  operativo: eder2019
  annio-operativo: 2019
  initial-scale: 1.0
  user-scalable: no
  deviceWidthForMobile: 768px
  grid-buffer: wsql
`