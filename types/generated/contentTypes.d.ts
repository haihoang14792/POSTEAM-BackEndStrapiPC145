import type { Schema, Attribute } from '@strapi/strapi';

export interface AdminPermission extends Schema.CollectionType {
  collectionName: 'admin_permissions';
  info: {
    name: 'Permission';
    description: '';
    singularName: 'permission';
    pluralName: 'permissions';
    displayName: 'Permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Attribute.JSON & Attribute.DefaultTo<{}>;
    subject: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    properties: Attribute.JSON & Attribute.DefaultTo<{}>;
    conditions: Attribute.JSON & Attribute.DefaultTo<[]>;
    role: Attribute.Relation<'admin::permission', 'manyToOne', 'admin::role'>;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'admin::permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminUser extends Schema.CollectionType {
  collectionName: 'admin_users';
  info: {
    name: 'User';
    description: '';
    singularName: 'user';
    pluralName: 'users';
    displayName: 'User';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    firstname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    lastname: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    username: Attribute.String;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.Private &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    resetPasswordToken: Attribute.String & Attribute.Private;
    registrationToken: Attribute.String & Attribute.Private;
    isActive: Attribute.Boolean &
      Attribute.Private &
      Attribute.DefaultTo<false>;
    roles: Attribute.Relation<'admin::user', 'manyToMany', 'admin::role'> &
      Attribute.Private;
    blocked: Attribute.Boolean & Attribute.Private & Attribute.DefaultTo<false>;
    preferedLanguage: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'admin::user', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    updatedBy: Attribute.Relation<'admin::user', 'oneToOne', 'admin::user'> &
      Attribute.Private;
  };
}

export interface AdminRole extends Schema.CollectionType {
  collectionName: 'admin_roles';
  info: {
    name: 'Role';
    description: '';
    singularName: 'role';
    pluralName: 'roles';
    displayName: 'Role';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    code: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    description: Attribute.String;
    users: Attribute.Relation<'admin::role', 'manyToMany', 'admin::user'>;
    permissions: Attribute.Relation<
      'admin::role',
      'oneToMany',
      'admin::permission'
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<'admin::role', 'oneToOne', 'admin::user'> &
      Attribute.Private;
    updatedBy: Attribute.Relation<'admin::role', 'oneToOne', 'admin::user'> &
      Attribute.Private;
  };
}

export interface AdminApiToken extends Schema.CollectionType {
  collectionName: 'strapi_api_tokens';
  info: {
    name: 'Api Token';
    singularName: 'api-token';
    pluralName: 'api-tokens';
    displayName: 'Api Token';
    description: '';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<''>;
    type: Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Attribute.Required &
      Attribute.DefaultTo<'read-only'>;
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    lastUsedAt: Attribute.DateTime;
    permissions: Attribute.Relation<
      'admin::api-token',
      'oneToMany',
      'admin::api-token-permission'
    >;
    expiresAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::api-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'admin::api-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Schema.CollectionType {
  collectionName: 'strapi_api_token_permissions';
  info: {
    name: 'API Token Permission';
    description: '';
    singularName: 'api-token-permission';
    pluralName: 'api-token-permissions';
    displayName: 'API Token Permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    token: Attribute.Relation<
      'admin::api-token-permission',
      'manyToOne',
      'admin::api-token'
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::api-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'admin::api-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminTransferToken extends Schema.CollectionType {
  collectionName: 'strapi_transfer_tokens';
  info: {
    name: 'Transfer Token';
    singularName: 'transfer-token';
    pluralName: 'transfer-tokens';
    displayName: 'Transfer Token';
    description: '';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    description: Attribute.String &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Attribute.DefaultTo<''>;
    accessKey: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    lastUsedAt: Attribute.DateTime;
    permissions: Attribute.Relation<
      'admin::transfer-token',
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    expiresAt: Attribute.DateTime;
    lifespan: Attribute.BigInteger;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::transfer-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'admin::transfer-token',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface AdminTransferTokenPermission extends Schema.CollectionType {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    name: 'Transfer Token Permission';
    description: '';
    singularName: 'transfer-token-permission';
    pluralName: 'transfer-token-permissions';
    displayName: 'Transfer Token Permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    token: Attribute.Relation<
      'admin::transfer-token-permission',
      'manyToOne',
      'admin::transfer-token'
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'admin::transfer-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'admin::transfer-token-permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUploadFile extends Schema.CollectionType {
  collectionName: 'files';
  info: {
    singularName: 'file';
    pluralName: 'files';
    displayName: 'File';
    description: '';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String & Attribute.Required;
    alternativeText: Attribute.String;
    caption: Attribute.String;
    width: Attribute.Integer;
    height: Attribute.Integer;
    formats: Attribute.JSON;
    hash: Attribute.String & Attribute.Required;
    ext: Attribute.String;
    mime: Attribute.String & Attribute.Required;
    size: Attribute.Decimal & Attribute.Required;
    url: Attribute.String & Attribute.Required;
    previewUrl: Attribute.String;
    provider: Attribute.String & Attribute.Required;
    provider_metadata: Attribute.JSON;
    related: Attribute.Relation<'plugin::upload.file', 'morphToMany'>;
    folder: Attribute.Relation<
      'plugin::upload.file',
      'manyToOne',
      'plugin::upload.folder'
    > &
      Attribute.Private;
    folderPath: Attribute.String &
      Attribute.Required &
      Attribute.Private &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::upload.file',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::upload.file',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUploadFolder extends Schema.CollectionType {
  collectionName: 'upload_folders';
  info: {
    singularName: 'folder';
    pluralName: 'folders';
    displayName: 'Folder';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    pathId: Attribute.Integer & Attribute.Required & Attribute.Unique;
    parent: Attribute.Relation<
      'plugin::upload.folder',
      'manyToOne',
      'plugin::upload.folder'
    >;
    children: Attribute.Relation<
      'plugin::upload.folder',
      'oneToMany',
      'plugin::upload.folder'
    >;
    files: Attribute.Relation<
      'plugin::upload.folder',
      'oneToMany',
      'plugin::upload.file'
    >;
    path: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::upload.folder',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::upload.folder',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginContentReleasesRelease extends Schema.CollectionType {
  collectionName: 'strapi_releases';
  info: {
    singularName: 'release';
    pluralName: 'releases';
    displayName: 'Release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String & Attribute.Required;
    releasedAt: Attribute.DateTime;
    scheduledAt: Attribute.DateTime;
    timezone: Attribute.String;
    status: Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'empty']
    > &
      Attribute.Required;
    actions: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::content-releases.release',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Schema.CollectionType {
  collectionName: 'strapi_release_actions';
  info: {
    singularName: 'release-action';
    pluralName: 'release-actions';
    displayName: 'Release Action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    type: Attribute.Enumeration<['publish', 'unpublish']> & Attribute.Required;
    entry: Attribute.Relation<
      'plugin::content-releases.release-action',
      'morphToOne'
    >;
    contentType: Attribute.String & Attribute.Required;
    locale: Attribute.String;
    release: Attribute.Relation<
      'plugin::content-releases.release-action',
      'manyToOne',
      'plugin::content-releases.release'
    >;
    isEntryValid: Attribute.Boolean;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::content-releases.release-action',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::content-releases.release-action',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Schema.CollectionType {
  collectionName: 'up_permissions';
  info: {
    name: 'permission';
    description: '';
    singularName: 'permission';
    pluralName: 'permissions';
    displayName: 'Permission';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Attribute.String & Attribute.Required;
    role: Attribute.Relation<
      'plugin::users-permissions.permission',
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.permission',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole extends Schema.CollectionType {
  collectionName: 'up_roles';
  info: {
    name: 'role';
    description: '';
    singularName: 'role';
    pluralName: 'roles';
    displayName: 'Role';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    description: Attribute.String;
    type: Attribute.String & Attribute.Unique;
    permissions: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    users: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToMany',
      'plugin::users-permissions.user'
    >;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.role',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginUsersPermissionsUser extends Schema.CollectionType {
  collectionName: 'up_users';
  info: {
    name: 'user';
    description: '';
    singularName: 'user';
    pluralName: 'users';
    displayName: 'User';
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    username: Attribute.String &
      Attribute.Required &
      Attribute.Unique &
      Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    email: Attribute.Email &
      Attribute.Required &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Attribute.String;
    password: Attribute.Password &
      Attribute.Private &
      Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    resetPasswordToken: Attribute.String & Attribute.Private;
    confirmationToken: Attribute.String & Attribute.Private;
    role: Attribute.Relation<
      'plugin::users-permissions.user',
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    confirmed: Attribute.Boolean & Attribute.DefaultTo<true>;
    blocked: Attribute.Boolean & Attribute.DefaultTo<false>;
    Name: Attribute.String;
    Position: Attribute.String;
    Department: Attribute.String;
    qr_code_url: Attribute.String;
    DHGPosition: Attribute.String;
    startingdate: Attribute.Date;
    Phone: Attribute.String;
    IDuser: Attribute.String;
    Status: Attribute.String;
    EmailDHG: Attribute.Email;
    Exportlist: Attribute.Boolean & Attribute.DefaultTo<false>;
    Purchase: Attribute.Boolean;
    Invoice: Attribute.Boolean & Attribute.DefaultTo<false>;
    ReadPOS: Attribute.Boolean & Attribute.DefaultTo<false>;
    Exportlister: Attribute.Boolean & Attribute.DefaultTo<false>;
    Purchaseer: Attribute.Boolean & Attribute.DefaultTo<false>;
    Invoiceer: Attribute.Boolean & Attribute.DefaultTo<false>;
    WritePOS: Attribute.Boolean & Attribute.DefaultTo<false>;
    Admin: Attribute.Boolean & Attribute.DefaultTo<false>;
    Leader: Attribute.Boolean & Attribute.DefaultTo<false>;
    Warehouse: Attribute.Boolean & Attribute.DefaultTo<false>;
    Devicelist: Attribute.Boolean & Attribute.DefaultTo<false>;
    Receivelist: Attribute.Boolean & Attribute.DefaultTo<false>;
    ReadWarehouse: Attribute.Boolean & Attribute.DefaultTo<false>;
    Receivelistkho: Attribute.Boolean & Attribute.DefaultTo<false>;
    Projecter: Attribute.Boolean & Attribute.DefaultTo<false>;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::users-permissions.user',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::users-permissions.user',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface PluginI18NLocale extends Schema.CollectionType {
  collectionName: 'i18n_locale';
  info: {
    singularName: 'locale';
    pluralName: 'locales';
    collectionName: 'locales';
    displayName: 'Locale';
    description: '';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    name: Attribute.String &
      Attribute.SetMinMax<
        {
          min: 1;
          max: 50;
        },
        number
      >;
    code: Attribute.String & Attribute.Unique;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'plugin::i18n.locale',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'plugin::i18n.locale',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiBannerBanner extends Schema.CollectionType {
  collectionName: 'banners';
  info: {
    singularName: 'banner';
    pluralName: 'banners';
    displayName: 'Banner';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    NameBanner: Attribute.String & Attribute.Required;
    imgBanner: Attribute.Media<'images' | 'files' | 'videos' | 'audios', true> &
      Attribute.Required;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::banner.banner',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::banner.banner',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiCustomerlistCustomerlist extends Schema.CollectionType {
  collectionName: 'customerlists';
  info: {
    singularName: 'customerlist';
    pluralName: 'customerlists';
    displayName: 'Customerlist';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Customer: Attribute.Enumeration<
      [
        'Family Mart',
        'Kohnan',
        'Sukiya',
        'Colowide',
        'FMV OFFICE',
        'Kohnan OFFICE',
        'Sukiya OFFICE',
        'Ph\u00FAc Long',
        'Ph\u00FAc Long OFFICE',
        'Ministop OFFICE',
        'Retail'
      ]
    > &
      Attribute.Required;
    StoreID: Attribute.String & Attribute.Required;
    Address: Attribute.String & Attribute.Required;
    Open: Attribute.Date;
    Close: Attribute.Date;
    Phone: Attribute.String;
    Status: Attribute.Boolean & Attribute.DefaultTo<true>;
    device_service: Attribute.Relation<
      'api::customerlist.customerlist',
      'oneToOne',
      'api::device-service.device-service'
    >;
    Area: Attribute.String;
    CompanyName: Attribute.String & Attribute.Required;
    TaxCode: Attribute.String;
    StoreName: Attribute.String;
    AddressOFF: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::customerlist.customerlist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::customerlist.customerlist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiDeviceCustomerDeviceCustomer extends Schema.CollectionType {
  collectionName: 'device_customers';
  info: {
    singularName: 'device-customer';
    pluralName: 'device-customers';
    displayName: 'DeviceCustomer';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Location: Attribute.String;
    Item: Attribute.String;
    Model: Attribute.String;
    Qty: Attribute.Integer;
    SerialNumber: Attribute.String;
    Status: Attribute.Boolean;
    StoreID: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::device-customer.device-customer',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::device-customer.device-customer',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiDeviceDetailHandoverDeviceDetailHandover
  extends Schema.CollectionType {
  collectionName: 'device_detail_handovers';
  info: {
    singularName: 'device-detail-handover';
    pluralName: 'device-detail-handovers';
    displayName: 'DeviceDetailHandover';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Customer: Attribute.String;
    DeliveryDate: Attribute.Date;
    DeviceName: Attribute.String;
    BrandName: Attribute.String;
    Model: Attribute.String;
    SerialNumber: Attribute.String;
    Store: Attribute.String;
    Location: Attribute.String;
    Status: Attribute.String;
    Note: Attribute.Text;
    Votes: Attribute.String;
    DeviceStatus: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::device-detail-handover.device-detail-handover',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::device-detail-handover.device-detail-handover',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiDeviceDetailRetrieveDeviceDetailRetrieve
  extends Schema.CollectionType {
  collectionName: 'device_detail_retrieves';
  info: {
    singularName: 'device-detail-retrieve';
    pluralName: 'device-detail-retrieves';
    displayName: 'DeviceDetailRetrieve';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Customer: Attribute.String;
    DeliveryDate: Attribute.Date;
    DeviceName: Attribute.String;
    BrandName: Attribute.String;
    Model: Attribute.String;
    SerialNumber: Attribute.String;
    Store: Attribute.String;
    Location: Attribute.String;
    Status: Attribute.String;
    Note: Attribute.String;
    StoreRecall: Attribute.String;
    Votes: Attribute.String;
    DeviceStatus: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::device-detail-retrieve.device-detail-retrieve',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::device-detail-retrieve.device-detail-retrieve',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiDeviceServiceDeviceService extends Schema.CollectionType {
  collectionName: 'device_services';
  info: {
    singularName: 'device-service';
    pluralName: 'device-services';
    displayName: 'DeviceService';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    i18n: {
      localized: true;
    };
  };
  attributes: {
    Customer: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    DeliveryDate: Attribute.Date &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    DeviceName: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    BrandName: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    Model: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    SerialNumber: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    Store: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    Location: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    Status: Attribute.String &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    Note: Attribute.Text &
      Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::device-service.device-service',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::device-service.device-service',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    localizations: Attribute.Relation<
      'api::device-service.device-service',
      'oneToMany',
      'api::device-service.device-service'
    >;
    locale: Attribute.String;
  };
}

export interface ApiDevicesFormDevicesForm extends Schema.CollectionType {
  collectionName: 'devices_forms';
  info: {
    singularName: 'devices-form';
    pluralName: 'devices-forms';
    displayName: 'DevicesForm';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Ticket: Attribute.String;
    Customer: Attribute.String;
    Store: Attribute.String;
    Person: Attribute.String;
    Status: Attribute.String;
    Address: Attribute.String;
    Votes: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::devices-form.devices-form',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::devices-form.devices-form',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiDhguserDhguser extends Schema.CollectionType {
  collectionName: 'dhgusers';
  info: {
    singularName: 'dhguser';
    pluralName: 'dhgusers';
    displayName: 'DHGUSER';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    FullName: Attribute.String & Attribute.Required & Attribute.Unique;
    Position: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::dhguser.dhguser',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::dhguser.dhguser',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiExportlistExportlist extends Schema.CollectionType {
  collectionName: 'exportlists';
  info: {
    singularName: 'exportlist';
    pluralName: 'exportlists';
    displayName: 'Exportlist';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ProductName: Attribute.String;
    Model: Attribute.String;
    DVT: Attribute.String;
    totalexport: Attribute.Integer;
    TypeKho: Attribute.String;
    Ticket: Attribute.String;
    SerialNumber: Attribute.Text;
    NameExport: Attribute.String;
    Check: Attribute.Boolean & Attribute.DefaultTo<false>;
    NameCreate: Attribute.String;
    Status: Attribute.String;
    Note: Attribute.String;
    SerialNumberLoan: Attribute.Text;
    totalexportLoan: Attribute.Integer;
    BrandName: Attribute.String;
    Type: Attribute.String;
    SerialNumberDHG: Attribute.Text;
    totalexportDHG: Attribute.Integer;
    TicketDHG: Attribute.String;
    TypeDevice: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::exportlist.exportlist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::exportlist.exportlist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiExportloanExportloan extends Schema.CollectionType {
  collectionName: 'exportloans';
  info: {
    singularName: 'exportloan';
    pluralName: 'exportloans';
    displayName: 'Exportloan';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ProductName: Attribute.String;
    Model: Attribute.String;
    DVT: Attribute.String;
    TypeKho: Attribute.String;
    totalexport: Attribute.Integer;
    SerialNumber: Attribute.String;
    Ticket: Attribute.String;
    NameExportLoan: Attribute.String;
    Status: Attribute.String;
    Check: Attribute.Boolean & Attribute.DefaultTo<false>;
    BrandName: Attribute.String;
    Votes: Attribute.String;
    Type: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::exportloan.exportloan',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::exportloan.exportloan',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiExportloanticketExportloanticket
  extends Schema.CollectionType {
  collectionName: 'exportloantickets';
  info: {
    singularName: 'exportloanticket';
    pluralName: 'exportloantickets';
    displayName: 'Exportloanticket';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Ticket: Attribute.String;
    Customer: Attribute.String;
    Store: Attribute.String;
    Person: Attribute.String;
    Status: Attribute.String;
    Votes: Attribute.String;
    DeliveryAddress: Attribute.String;
    PersonInvoice: Attribute.String;
    InvoiceNumber: Attribute.String;
    Note: Attribute.Text;
    PersonApprove: Attribute.String;
    PersonConfirm: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::exportloanticket.exportloanticket',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::exportloanticket.exportloanticket',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiImportlistImportlist extends Schema.CollectionType {
  collectionName: 'importlists';
  info: {
    singularName: 'importlist';
    pluralName: 'importlists';
    displayName: 'Importlist';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ProductName: Attribute.String;
    Model: Attribute.String;
    DVT: Attribute.String;
    totalimport: Attribute.Integer;
    TypeKho: Attribute.String;
    Ticket: Attribute.String;
    SerialNumber: Attribute.Text;
    NameImport: Attribute.String;
    Check: Attribute.Boolean & Attribute.DefaultTo<false>;
    BrandName: Attribute.String;
    Type: Attribute.String;
    Status: Attribute.String;
    Note: Attribute.Text;
    totalimportNCC: Attribute.Integer;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::importlist.importlist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::importlist.importlist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiJobcustomerJobcustomer extends Schema.CollectionType {
  collectionName: 'jobcustomers';
  info: {
    singularName: 'jobcustomer';
    pluralName: 'jobcustomers';
    displayName: 'jobcustomer';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Ticket: Attribute.String;
    StoreID: Attribute.String;
    ListJob: Attribute.Text;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::jobcustomer.jobcustomer',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::jobcustomer.jobcustomer',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiProjectOfDhgProjectOfDhg extends Schema.CollectionType {
  collectionName: 'project_of_dhgs';
  info: {
    singularName: 'project-of-dhg';
    pluralName: 'project-of-dhgs';
    displayName: 'Project-of-DHG';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Customer: Attribute.String;
    StoreID: Attribute.String;
    Address: Attribute.String;
    Detail: Attribute.Text;
    Status: Attribute.Boolean & Attribute.Required & Attribute.DefaultTo<true>;
    Person: Attribute.String;
    Person2nd: Attribute.String;
    Note: Attribute.Text;
    Ticket: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::project-of-dhg.project-of-dhg',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::project-of-dhg.project-of-dhg',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiProjectcustomerProjectcustomer
  extends Schema.CollectionType {
  collectionName: 'projectcustomers';
  info: {
    singularName: 'projectcustomer';
    pluralName: 'projectcustomers';
    displayName: 'projectcustomer';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    Project: Attribute.String;
    detailProject: Attribute.String;
    imgProject: Attribute.Media<'images' | 'files' | 'videos' | 'audios', true>;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::projectcustomer.projectcustomer',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::projectcustomer.projectcustomer',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiStoreStore extends Schema.CollectionType {
  collectionName: 'stores';
  info: {
    singularName: 'store';
    pluralName: 'stores';
    displayName: 'Store';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    StoreID: Attribute.String;
    ListJob: Attribute.String;
    DescriptionJob: Attribute.String;
    DateJob: Attribute.Date;
    Note: Attribute.String;
    StatusJob: Attribute.Boolean &
      Attribute.Required &
      Attribute.DefaultTo<false>;
    Person: Attribute.String & Attribute.Required;
    DateEndJob: Attribute.Date;
    Ticket: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::store.store',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::store.store',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiSupplierSupplier extends Schema.CollectionType {
  collectionName: 'suppliers';
  info: {
    singularName: 'supplier';
    pluralName: 'suppliers';
    displayName: 'supplier';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    NameNCC: Attribute.String;
    Phone: Attribute.String;
    Email: Attribute.Email;
    Product: Attribute.String;
    NameContact: Attribute.String;
    TaxCode: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::supplier.supplier',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::supplier.supplier',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiSupplierDetailSupplierDetail extends Schema.CollectionType {
  collectionName: 'supplier_details';
  info: {
    singularName: 'supplier-detail';
    pluralName: 'supplier-details';
    displayName: 'SupplierDetail';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ProductName: Attribute.String;
    SerialNumber: Attribute.Text;
    InvoiceDate: Attribute.Date;
    Warranty: Attribute.Integer;
    Status: Attribute.String;
    Ticket: Attribute.String;
    Qty: Attribute.Integer;
    Model: Attribute.String;
    BrandName: Attribute.String;
    Type: Attribute.String;
    DVT: Attribute.String;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::supplier-detail.supplier-detail',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::supplier-detail.supplier-detail',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiSupplierFromSupplierFrom extends Schema.CollectionType {
  collectionName: 'supplier_froms';
  info: {
    singularName: 'supplier-from';
    pluralName: 'supplier-froms';
    displayName: 'SupplierFrom';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ProductName: Attribute.String;
    Purchuser: Attribute.String;
    Date: Attribute.Date;
    DVT: Attribute.String;
    Qty: Attribute.Integer;
    UnitPrice: Attribute.Decimal;
    Vat: Attribute.Decimal;
    TotalAmount: Attribute.Decimal;
    AmountSupplier: Attribute.Decimal;
    Currency: Attribute.String;
    InvoiceNumber: Attribute.String;
    InvoiceDate: Attribute.Date;
    NameNCC: Attribute.String;
    Status: Attribute.String;
    Note: Attribute.Text;
    ShippingAddress: Attribute.String;
    NameCreate: Attribute.String;
    Ticket: Attribute.String;
    SerialNumber: Attribute.Text;
    isProductSent: Attribute.Boolean;
    Model: Attribute.String;
    BrandName: Attribute.String;
    Type: Attribute.String;
    Customer: Attribute.String;
    StoreID: Attribute.String;
    VatRate: Attribute.Integer;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::supplier-from.supplier-from',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::supplier-from.supplier-from',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiWarehousedetailWarehousedetail
  extends Schema.CollectionType {
  collectionName: 'warehousedetails';
  info: {
    singularName: 'warehousedetail';
    pluralName: 'warehousedetails';
    displayName: 'Warehousedetail';
    description: '';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    ProductName: Attribute.String;
    Model: Attribute.String;
    DVT: Attribute.String;
    inventoryDK: Attribute.Integer;
    totalNTK: Attribute.Integer;
    totalXTK: Attribute.Integer;
    inventoryCK: Attribute.Integer;
    DHG: Attribute.Integer;
    POS: Attribute.Integer;
    POSHN: Attribute.Integer;
    BrandName: Attribute.String;
    Type: Attribute.String;
    closedMonth: Attribute.Integer;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::warehousedetail.warehousedetail',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::warehousedetail.warehousedetail',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

export interface ApiWarehouselistWarehouselist extends Schema.CollectionType {
  collectionName: 'warehouselists';
  info: {
    singularName: 'warehouselist';
    pluralName: 'warehouselists';
    displayName: 'Warehouselist';
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    NameKho: Attribute.String;
    TypeKho: Attribute.String;
    Address: Attribute.Text;
    DescriptionKho: Attribute.Text;
    createdAt: Attribute.DateTime;
    updatedAt: Attribute.DateTime;
    publishedAt: Attribute.DateTime;
    createdBy: Attribute.Relation<
      'api::warehouselist.warehouselist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
    updatedBy: Attribute.Relation<
      'api::warehouselist.warehouselist',
      'oneToOne',
      'admin::user'
    > &
      Attribute.Private;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface ContentTypes {
      'admin::permission': AdminPermission;
      'admin::user': AdminUser;
      'admin::role': AdminRole;
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
      'plugin::i18n.locale': PluginI18NLocale;
      'api::banner.banner': ApiBannerBanner;
      'api::customerlist.customerlist': ApiCustomerlistCustomerlist;
      'api::device-customer.device-customer': ApiDeviceCustomerDeviceCustomer;
      'api::device-detail-handover.device-detail-handover': ApiDeviceDetailHandoverDeviceDetailHandover;
      'api::device-detail-retrieve.device-detail-retrieve': ApiDeviceDetailRetrieveDeviceDetailRetrieve;
      'api::device-service.device-service': ApiDeviceServiceDeviceService;
      'api::devices-form.devices-form': ApiDevicesFormDevicesForm;
      'api::dhguser.dhguser': ApiDhguserDhguser;
      'api::exportlist.exportlist': ApiExportlistExportlist;
      'api::exportloan.exportloan': ApiExportloanExportloan;
      'api::exportloanticket.exportloanticket': ApiExportloanticketExportloanticket;
      'api::importlist.importlist': ApiImportlistImportlist;
      'api::jobcustomer.jobcustomer': ApiJobcustomerJobcustomer;
      'api::project-of-dhg.project-of-dhg': ApiProjectOfDhgProjectOfDhg;
      'api::projectcustomer.projectcustomer': ApiProjectcustomerProjectcustomer;
      'api::store.store': ApiStoreStore;
      'api::supplier.supplier': ApiSupplierSupplier;
      'api::supplier-detail.supplier-detail': ApiSupplierDetailSupplierDetail;
      'api::supplier-from.supplier-from': ApiSupplierFromSupplierFrom;
      'api::warehousedetail.warehousedetail': ApiWarehousedetailWarehousedetail;
      'api::warehouselist.warehouselist': ApiWarehouselistWarehouselist;
    }
  }
}
