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

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'auth.login-texts': AuthLoginTexts;
      'maps.map-component': MapsMapComponent;
    }
  }
}
