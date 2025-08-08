import type { Schema, Struct } from '@strapi/strapi';

export interface AuthLoginTexts extends Struct.ComponentSchema {
  collectionName: 'components_auth_login_texts';
  info: {
    description: '';
    displayName: 'LoginComponent';
  };
  attributes: {
    captchaError: Schema.Attribute.String;
    errorMessage1: Schema.Attribute.String;
    errorMessage2: Schema.Attribute.String;
    labelForgotPassword: Schema.Attribute.String;
    labelPassword: Schema.Attribute.String;
    labelUsername: Schema.Attribute.String;
    mainLogo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    placeholderPassword: Schema.Attribute.String;
    placeholderUsername: Schema.Attribute.String;
    submitButton: Schema.Attribute.String;
    titleMain: Schema.Attribute.String;
    titleSub: Schema.Attribute.String;
  };
}

export interface DcaAddWellDcaComponent extends Struct.ComponentSchema {
  collectionName: 'components_dca_add_well_dca_components';
  info: {
    displayName: 'AddWellDcaComponent';
  };
  attributes: {
    prueba: Schema.Attribute.String;
  };
}

export interface DcaButtonsComponent extends Struct.ComponentSchema {
  collectionName: 'components_dca_buttons_components';
  info: {
    description: '';
    displayName: 'ButtonsComponent';
  };
  attributes: {
    continue: Schema.Attribute.String;
    done: Schema.Attribute.String;
    previous: Schema.Attribute.String;
    save: Schema.Attribute.String;
    saveAndExit: Schema.Attribute.String;
  };
}

export interface DcaDashboardDcaComponent extends Struct.ComponentSchema {
  collectionName: 'components_dca_dashboard_dca_components';
  info: {
    displayName: 'DashboardDcaComponent';
  };
  attributes: {
    prueba: Schema.Attribute.String;
  };
}

export interface DcaDcaComponent extends Struct.ComponentSchema {
  collectionName: 'components_dca_dca_components';
  info: {
    displayName: 'DcaComponent';
  };
  attributes: {};
}

export interface DcaStepMenuWellDcaComponent extends Struct.ComponentSchema {
  collectionName: 'components_dca_step_menu_well_dca_components';
  info: {
    description: '';
    displayName: 'stepMenuWellDcaComponent';
  };
  attributes: {
    buttonsComponent: Schema.Attribute.Component<
      'dca.buttons-component',
      false
    >;
    stepsComponent: Schema.Attribute.Component<'dca.steps-component', true>;
  };
}

export interface DcaStepsComponent extends Struct.ComponentSchema {
  collectionName: 'components_dca_steps_components';
  info: {
    description: '';
    displayName: 'StepsComponent';
  };
  attributes: {
    description: Schema.Attribute.String;
    key: Schema.Attribute.Enumeration<
      ['step0', 'step1', 'step2', 'step3', 'step4']
    >;
    title: Schema.Attribute.String;
  };
}

export interface MapsMapComponent extends Struct.ComponentSchema {
  collectionName: 'components_maps_map_components';
  info: {
    description: '';
    displayName: 'MapComponent';
  };
  attributes: {
    btnClearFilter: Schema.Attribute.String;
    btnCollapseLabel: Schema.Attribute.String;
    btnExpandLabel: Schema.Attribute.String;
    btnWellList: Schema.Attribute.String;
    bubblesIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    circleIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    deleteIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    heatIcon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    labelBubbleIcon: Schema.Attribute.String;
    labelCircleIcon: Schema.Attribute.String;
    labelDeleteIcon: Schema.Attribute.String;
    labelHeatIcon: Schema.Attribute.String;
    labelMoveIcon: Schema.Attribute.String;
    labelPolygonIcon: Schema.Attribute.String;
    labelSearchPlaceholder: Schema.Attribute.String;
    labelTableFilter: Schema.Attribute.String;
    moveIcon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    polygonIcon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    titleWellList: Schema.Attribute.String;
  };
}

export interface MapsTableAssetComponent extends Struct.ComponentSchema {
  collectionName: 'components_maps_table_asset_components';
  info: {
    displayName: 'TableAssetComponent';
  };
  attributes: {
    labelAssetName: Schema.Attribute.String;
    labelCounty: Schema.Attribute.String;
    labelDevices: Schema.Attribute.String;
    labelFiled: Schema.Attribute.String;
    labelLatitude: Schema.Attribute.String;
    labelLongitude: Schema.Attribute.String;
    labelRegion: Schema.Attribute.String;
    labelSelectWell: Schema.Attribute.String;
    textLoadingData: Schema.Attribute.String;
    tooltipDevices: Schema.Attribute.String;
  };
}

export interface MapsTableMapComponent extends Struct.ComponentSchema {
  collectionName: 'components_maps_table_map_components';
  info: {
    displayName: 'tableMapComponent';
  };
  attributes: {
    labelAlarms: Schema.Attribute.String;
    labelCounty: Schema.Attribute.String;
    labelFiled: Schema.Attribute.String;
    labelFluidType: Schema.Attribute.String;
    labelLatitude: Schema.Attribute.String;
    labelLongitude: Schema.Attribute.String;
    labelRegion: Schema.Attribute.String;
    labelSelectWell: Schema.Attribute.String;
    labelTypeProcess: Schema.Attribute.String;
    labelWellName: Schema.Attribute.String;
    textLoadingData: Schema.Attribute.String;
    tooltipActiveAlerts: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'auth.login-texts': AuthLoginTexts;
      'dca.add-well-dca-component': DcaAddWellDcaComponent;
      'dca.buttons-component': DcaButtonsComponent;
      'dca.dashboard-dca-component': DcaDashboardDcaComponent;
      'dca.dca-component': DcaDcaComponent;
      'dca.step-menu-well-dca-component': DcaStepMenuWellDcaComponent;
      'dca.steps-component': DcaStepsComponent;
      'maps.map-component': MapsMapComponent;
      'maps.table-asset-component': MapsTableAssetComponent;
      'maps.table-map-component': MapsTableMapComponent;
    }
  }
}
