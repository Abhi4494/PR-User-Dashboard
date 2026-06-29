'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);

module.exports = function initModels(sequelize) {
const db = {};

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;


db.ApiToken = require('./apitoken.js')(sequelize,Sequelize);
db.PressRelease = require('./pressrelease.js')(sequelize,Sequelize);
db.Services = require('./services.js')(sequelize,Sequelize);
db.Faq = require('./faq.js')(sequelize,Sequelize);
db.Testimonial = require('./testimonial.js')(sequelize,Sequelize);
db.Categories = require('./categories.js')(sequelize,Sequelize);
db.Products = require('./products.js')(sequelize,Sequelize);
db.ProductSeo = require('./productseo.js')(sequelize,Sequelize);
db.ProductionCostReports = require('./productioncostreports.js')(sequelize,Sequelize);
db.ProductPcrReportMappings = require('./productpcrreportmappings.js')(sequelize,Sequelize);
db.ProductionCostReportClusters = require('./productioncostreportclusters.js')(sequelize,Sequelize);
db.ProductionCostReportClusterSubscriptionMapping = require('./productioncostreportclustersubscriptionmapping.js')(sequelize,Sequelize);
db.ProductionCostReportSubscription = require('./productioncostreportsubscription.js')(sequelize,Sequelize);
db.Country = require('./countries.js')(sequelize,Sequelize);
db.MarketResearchReport = require('./marketresearchreport.js')(sequelize,Sequelize);
db.MarketResearchReportCategoryMapping = require('./marketresearchreportcategorymapping.js')(sequelize,Sequelize);
db.MarketResearchReportCluster = require('./marketresearchreportcluster.js')(sequelize,Sequelize);
db.MarketResearchReportClusterLicenseMapping = require('./marketresearchreportclusterlicensemapping.js')(sequelize,Sequelize);
db.License = require('./license.js')(sequelize,Sequelize);
db.NewsArticles = require('./newsarticles.js')(sequelize,Sequelize);
db.Clients = require('./clients.js')(sequelize,Sequelize);
db.AddOnCategories = require('./addoncategories.js')(sequelize,Sequelize);
db.AddOnSubCategories = require('./addonsubcategories.js')(sequelize,Sequelize);
db.PCRAddOnMappings = require('./pcraddonmappings.js')(sequelize,Sequelize);
db.PriceTrendProductDetail = require('./pricetrendproductdetail.js')(sequelize,Sequelize);
db.HistoricalPriceTrendProduct = require('./historicalpricetrendproduct.js')(sequelize,Sequelize);
db.PriceTrendsArticleMapping = require('./pricetrendsarticlemapping.js')(sequelize,Sequelize);
db.PriceTrendsPCRMapping = require('./pricetrendspcrmapping.js')(sequelize,Sequelize);
db.PriceTrendsMrrMapping = require('./pricetrendsmrrmapping.js')(sequelize,Sequelize);
db.Newsletter = require('./newsletter.js')(sequelize,Sequelize);
db.ContactUs  = require('./contactus.js')(sequelize,Sequelize);
db.RequestSample = require('./requestsample.js')(sequelize,Sequelize);
db.ProductRequestSample = require('./productrequestsample.js')(sequelize,Sequelize);
db.ProductLocationMappings = require('./productlocationmappings.js')(sequelize,Sequelize);
db.ProductLocationGrades = require('./productlocationgrades.js')(sequelize,Sequelize);
db.PriceIndexes = require('./priceindexes.js')(sequelize,Sequelize);
db.Units = require('./units.js')(sequelize,Sequelize);
db.Registrations = require('./registrations.js')(sequelize,Sequelize);
db.Regions = require('./regions.js')(sequelize,Sequelize);
db.Subregions = require('./subregions.js')(sequelize,Sequelize);
db.States = require('./states.js')(sequelize,Sequelize);
db.Cities = require('./cities.js')(sequelize,Sequelize);
db.Tags = require('./tags.js')(sequelize,Sequelize);
db.Blogs = require('./blogs.js')(sequelize,Sequelize);
db.BlogTags = require('./blogtags.js')(sequelize,Sequelize);
db.JobDepartment = require('./jobdepartment.js')(sequelize,Sequelize);
db.JobRole = require('./jobrole.js')(sequelize,Sequelize);
db.JobLocations = require('./joblocations.js')(sequelize,Sequelize);
db.Careers = require('./careers.js')(sequelize,Sequelize);
db.NewsArticleTags = require('./newsarticletags.js')(sequelize,Sequelize);
db.StaticSEO = require('./staticseo.js')(sequelize,Sequelize);
db.JobApplication = require('./jobapplication.js')(sequelize,Sequelize);
db.Miscellaneous = require('./miscellaneous.js')(sequelize,Sequelize);
db.Redirection = require('./redirection.js')(sequelize,Sequelize);
db.SiteMap = require('./sitemap.js')(sequelize,Sequelize);
db.MrrKeyFeatures = require('./mrrkeyfeatures.js')(sequelize,Sequelize);
db.MrrKeySubFeatures = require('./mrrkeysubfeatures.js')(sequelize,Sequelize);
db.MrrReportFaq = require('./mrrreportfaq.js')(sequelize,Sequelize);
db.PcrReportFaq = require('./pcrreportfaq.js')(sequelize,Sequelize);
db.ProductFaq = require('./productfaq.js')(sequelize,Sequelize);
db.MrrLicenseKeyFeatureMapping = require('./mrrlicensekeyfeaturemapping.js')(sequelize,Sequelize);
db.MrrLicenseKeySubFeatureMapping = require('./mrrlicensekeysubfeaturemapping.js')(sequelize,Sequelize);
db.MrrUserLicenseType = require('./mrruserlicensetype.js')(sequelize,Sequelize);
db.Setting = require('./setting.js')(sequelize,Sequelize);
db.MrrKeySubChildfeature = require('./mrrkeysubchildfeature.js')(sequelize,Sequelize);
db.MrrLicenseKeySubChildFeatureMapping = require('./mrrlicensekeysubchildfeaturemapping.js')(sequelize,Sequelize);
db.ManufacturingPlantProjectReportOrders = require('./manufacturingplantprojectreportorders.js')(sequelize,Sequelize);
db.ManufacturingPlantProjectPaymentDetails = require('./manufacturingplantprojectpaymentdetails.js')(sequelize,Sequelize);
db.PriceTrendsOtherInfo = require('./pricetrendsotherinfo.js')(sequelize,Sequelize);
db.PcrUserLicenseType = require('./pcruserlicensetype.js')(sequelize,Sequelize);
db.PcrKeySubChildFeatures = require('./pcrkeysubchildfeatures.js')(sequelize,Sequelize);
db.PcrLicenseKeySubFeatureMapping = require('./pcrlicensekeysubfeaturemapping.js')(sequelize,Sequelize);
db.PcrLicenseKeySubChildFeatureMapping = require('./pcrlicensekeysubchildfeaturemapping.js')(sequelize,Sequelize);
db.ProductionCostReportOrders = require('./productioncostreportorders.js')(sequelize,Sequelize);
db.ProductionCostReportPaymentDetails = require('./productioncostreportpaymentdetails.js')(sequelize,Sequelize);
db.CommodityNewsLetters = require('./commoditynewsletters.js')(sequelize,Sequelize);
db.CommodityNewsLetterImages = require('./commoditynewsletterimages.js')(sequelize,Sequelize);
db.CommodityNewsletterInquiry = require('./commoditynewsletterinquiry.js')(sequelize,Sequelize);
db.WebsiteSetting = require('./websitesetting.js')(sequelize,Sequelize);
db.AiGeneratedBlogs = require('./aigeneratedblogs.js')(sequelize,Sequelize);
db.UserProfile = require('./userprofile.js')(sequelize,Sequelize);
db.InterestedTagMapping = require('./interestedtagmapping.js')(sequelize,Sequelize);
db.UserSubscriptionMappings = require('./usersubscriptionmappings.js')(sequelize,Sequelize);
db.RequestForSubscription = require('./requestforsubscription.js')(sequelize,Sequelize);
db.LogInUserDetails = require('./loginuserdetails.js')(sequelize,Sequelize);
db.ReportAuthor = require('./reportauthor.js')(sequelize,Sequelize);
db.ReportAuthorCategoryMapping = require('./reportauthorcategorymapping.js')(sequelize,Sequelize);
db.MrrAuthorMapping = require('./mrrauthormapping.js')(sequelize,Sequelize);
db.NewsArticleAuthorMapping = require('./newsarticleauthormapping.js')(sequelize,Sequelize);
db.BlogAuthorMapping = require('./blogauthormapping.js')(sequelize,Sequelize);
db.ProductAuthorMapping = require('./productauthormapping.js')(sequelize,Sequelize);
db.ProductLanguageVersion = require('./productlanguageversion.js')(sequelize,Sequelize);
db.PcrAuthorMapping = require('./pcrauthormapping.js')(sequelize,Sequelize);
db.MasterLanguage = require('./masterlanguage.js')(sequelize,Sequelize);
db.ProductLatestNews = require('./productlatestnews.js')(sequelize,Sequelize);
db.ProductReportResourceMapping = require('./productreportresourcemapping.js')(sequelize,Sequelize);

if(db.Services){
  db.Services.belongsTo(db.Services, {
    foreignKey: 'ParentService',
    targetKey: 'ServiceId', 
    as: 'pService'
  });

  db.Services.hasMany(db.Services, {
    foreignKey: 'ParentService',
    targetKey: 'ServiceId', 
    as: 'cService'
  });
}
if (db.Categories) {
  db.Categories.belongsTo(db.Categories, {
    foreignKey: 'ParentCategory',
    targetKey: 'CategoryId', 
    as: 'parent_category' // More meaningful alias
  });

  db.Categories.hasMany(db.Categories, {
    foreignKey: 'ParentCategory',
    sourceKey: 'CategoryId', 
    as: 'sub_categories' // Plural to indicate multiple children
  });


  db.Categories.hasMany(db.Blogs,{foreignKey:'CategoryID',sourceKey:"CategoryId",as:"blogs"});
  db.Blogs.belongsTo(db.Categories,{foreignKey:"CategoryID",sourceKey:"CategoryId",as:"category"});

  db.Categories.hasMany(db.NewsArticles,{foreignKey:'CategoryID',sourceKey:"CategoryId",as:"news_articles"});
  db.NewsArticles.belongsTo(db.Categories,{foreignKey:"CategoryID",sourceKey:"CategoryId",as:"category"});

}


if (db.Categories) 
{
  db.Products.belongsTo(db.Categories, {
    foreignKey: 'CategoryID',
    targetKey: 'CategoryId', 
    as: 'category' // More meaningful alias
  });

  db.Categories.hasMany(db.Products, {
    foreignKey: 'CategoryID',
    targetKey: 'CategoryId', 
    as: 'products' // Plural to indicate multiple children
  });
}

if (db.ProductionCostReportClusters) 
{
  db.ProductionCostReports.belongsTo(db.ProductionCostReportClusters, {
    foreignKey: 'ClusterId',
    targetKey: 'ClusterId', 
    as: 'report_cluster' // More meaningful alias
  });

  db.ProductionCostReportClusters.hasMany(db.ProductionCostReports, {
    foreignKey: 'ClusterId',
    targetKey: 'ClusterId', 
    as: 'pcr_reports' // Plural to indicate multiple children
  });
}
if (db.ProductionCostReportSubscription) 
{
  db.ProductionCostReportClusterSubscriptionMapping.belongsTo(db.ProductionCostReportSubscription, {
    foreignKey: 'PCRSubscriptionId',
    targetKey: 'PCRSubscriptionId', 
    as: 'pcr_subscription' // More meaningful alias
  });

  db.ProductionCostReportSubscription.hasMany(db.ProductionCostReportClusterSubscriptionMapping, {
    foreignKey: 'PCRSubscriptionId',
    targetKey: 'PCRSubscriptionId', 
    as: 'pcr_subscription_cluster_list' // Plural to indicate multiple children
  });

  db.PCRAddOnMappings.belongsTo(db.ProductionCostReportSubscription, {
    foreignKey: 'PCRSubscriptionId',
    targetKey: 'PCRSubscriptionId', 
    as: 'pcr_subscription_data' // More meaningful alias
  });

  db.ProductionCostReportSubscription.hasMany(db.PCRAddOnMappings, {
    foreignKey: 'PCRSubscriptionId',
    targetKey: 'PCRSubscriptionId', 
    as: 'pcr_subscription_addon_list' // Plural to indicate multiple children
  });


}


if (db.Categories) 
{
  db.ProductionCostReports.belongsTo(db.Categories, {
    foreignKey: 'CategoryID',
    targetKey: 'CategoryId', 
    as: 'category_data' // More meaningful alias
  });

  db.Categories.hasMany(db.ProductionCostReports, {
    foreignKey: 'CategoryID',
    targetKey: 'CategoryId', 
    as: 'pcr_reports_list' // Plural to indicate multiple children
  });
}
if (db.Country) 
{
  db.ProductionCostReports.belongsTo(db.Country, {
    foreignKey: 'CountryID',
    targetKey: 'CountryID', 
    as: 'country_data' // More meaningful alias
  });

  db.Country.hasMany(db.ProductionCostReports, {
    foreignKey: 'CountryID',
    targetKey: 'CountryID', 
    as: 'pcr_reports_list' // Plural to indicate multiple children
  });
}


if (db.License) 
{
  db.MarketResearchReportClusterLicenseMapping.belongsTo(db.License, {
    foreignKey: 'LicenseId',
    targetKey: 'LicenseId', 
    as: 'mrr_license' // More meaningful alias
  });

  db.License.hasMany(db.MarketResearchReportClusterLicenseMapping, {
    foreignKey: 'LicenseId',
    targetKey: 'LicenseId', 
    as: 'mrr_license_cluster_list' // Plural to indicate multiple children
  });
}

db.AddOnCategories.hasMany(db.AddOnSubCategories,{foreignKey:'AddOnCategoryID',sourceKey:"AddOnCategoryID",as:"addon_subcategories"});
db.AddOnSubCategories.belongsTo(db.AddOnCategories,{foreignKey:"AddOnCategoryID",sourceKey:"AddOnCategoryID",as:"addon_category"});

db.AddOnSubCategories.hasMany(db.PcrKeySubChildFeatures, {foreignKey: 'key_subfeature_id', sourceKey:"AddOnSubCategoryID", as: 'pcr_key_sub_childfeatures'});
db.PcrKeySubChildFeatures.belongsTo(db.AddOnSubCategories, {foreignKey: 'key_subfeature_id', sourceKey:"AddOnSubCategoryID", as: 'pcr_key_sub_features'});


db.Products.hasMany(db.ProductLocationMappings,{foreignKey:'ProductId',sourceKey:"ProductID",as:"product_location_mapping"});
db.ProductLocationMappings.belongsTo(db.Products,{foreignKey:"ProductId",targetKey:"ProductID",as:"product_details"});

// One Country has many ProductLocationMappings
db.Country.hasMany(db.ProductLocationMappings, {
  foreignKey: 'LocationId',     // foreign key in ProductLocationMappings
  sourceKey: 'CountryID',       // primary key in Country
  as: 'product_location_mapping'
});

// Each ProductLocationMapping belongs to one Country
db.ProductLocationMappings.belongsTo(db.Country, {
  foreignKey: 'LocationId',     // foreign key in ProductLocationMappings
  targetKey: 'CountryID',       // primary key in Country
  as: 'location_details'
});

// A ProductLocationMapping has many grades
db.ProductLocationMappings.hasMany(db.ProductLocationGrades, {
  foreignKey: 'ProductLocationMappingId',
  sourceKey: 'ProductLocationMappingId',
  as: 'grades'
});
db.ProductLocationGrades.belongsTo(db.ProductLocationMappings, {
  foreignKey: 'ProductLocationMappingId',
  targetKey: 'ProductLocationMappingId',
  as: 'mapping'
});


// One Country has many PriceIndexes
db.Units.hasMany(db.PriceIndexes, {
  foreignKey: 'Unit',    // foreign key in PriceIndexes
  targetKey: 'UnitId',   // primary key in Units
  as: 'price_index'
});

// Each PriceIndex belongs to one Unit
db.PriceIndexes.belongsTo(db.Units, {
  foreignKey: 'Unit',    // foreign key in PriceIndexes
  targetKey: 'UnitId',   // primary key in Units
  as: 'unit_details'
});

db.Units.belongsTo(db.Units, {
  foreignKey: 'ParentUnitId',
  targetKey: 'UnitId',
  as: 'parentUnit'
});

db.Regions.hasMany(db.Subregions,{foreignKey:'region_id',as:"sub_regions"});
db.Subregions.belongsTo(db.Regions,{foreignKey:"region_id",as:"region"});

db.Regions.hasMany(db.Country,{foreignKey:'region_id',as:"country"});
db.Country.belongsTo(db.Regions,{foreignKey:"region_id",as:"region"});

db.Subregions.hasMany(db.Country,{foreignKey:'subregion_id',as:"country"});
db.Country.belongsTo(db.Subregions,{foreignKey:"subregion_id",as:"subregion"});

db.Country.hasMany(db.States, {
  foreignKey: 'country_id',     
  sourceKey: 'CountryID',       
  as: 'states'
});

// Each ProductLocationMapping belongs to one Country
db.States.belongsTo(db.Country, {
  foreignKey: 'country_id', 
  targetKey: 'CountryID',
  as: 'country'
});


db.Country.hasMany(db.Cities, {
  foreignKey: 'country_id',     
  sourceKey: 'CountryID',       
  as: 'city'
});

db.Cities.belongsTo(db.Country, {
  foreignKey: 'country_id', 
  targetKey: 'CountryID',
  as: 'country'
});


db.States.hasMany(db.Cities, {
  foreignKey: 'state_id',         
  as: 'city'
});

db.Cities.belongsTo(db.States, {
  foreignKey: 'state_id', 
  as: 'states'
});

db.Tags.belongsToMany(db.Blogs, {through: 'BlogTags',foreignKey: 'TagID', otherKey: 'BlogID',});
db.Blogs.belongsToMany(db.Tags, {through: 'BlogTags',foreignKey: 'BlogID',otherKey: 'TagID'});

db.Tags.belongsToMany(db.NewsArticles, {through: 'NewsArticleTags',foreignKey: 'TagID', otherKey: 'ArticleID',});
db.NewsArticles.belongsToMany(db.Tags, {through: 'NewsArticleTags',foreignKey: 'ArticleID',otherKey: 'TagID'});


db.JobDepartment.hasMany(db.Careers, {foreignKey: 'department_id',as: 'careers'});
db.Careers.belongsTo(db.JobDepartment, {foreignKey: 'department_id', as: 'job_department'});

db.JobRole.hasMany(db.Careers, {foreignKey: 'role_id',as: 'careers'});
db.Careers.belongsTo(db.JobRole, {foreignKey: 'role_id', as: 'job_role'});

db.JobLocations.hasMany(db.Careers, {foreignKey: 'location_id',as: 'careers'});
db.Careers.belongsTo(db.JobLocations, {foreignKey: 'location_id', as: 'job_location'});

db.MrrKeyFeatures.hasMany(db.MrrKeySubFeatures, {foreignKey: 'key_feature_id',as: 'mrr_key_subfeatures'});
db.MrrKeySubFeatures.belongsTo(db.MrrKeyFeatures, {foreignKey: 'key_feature_id', as: 'mrr_key_features'});

db.MrrKeySubFeatures.hasMany(db.MrrKeySubChildfeature, {foreignKey: 'key_subfeature_id',as: 'mrr_key_sub_childfeatures'});
db.MrrKeySubChildfeature.belongsTo(db.MrrKeySubFeatures, {foreignKey: 'key_subfeature_id', as: 'mrr_key_sub_features'});


db.MarketResearchReportCluster.hasMany(db.MarketResearchReport, {foreignKey: 'ClusterId',as: 'mfg_reports'});
db.MarketResearchReport.belongsTo(db.MarketResearchReportCluster, {foreignKey: 'ClusterId', as: 'mfg_report_cluster'});


db.MarketResearchReport.hasMany(db.MarketResearchReportCategoryMapping, {
    foreignKey: "MRRReportId",
    sourceKey: "ReportId",
    as: "mrr_category_mappings"
});

db.MarketResearchReportCategoryMapping.belongsTo(db.MarketResearchReport, {
    foreignKey: "MRRReportId",
    targetKey: "ReportId",
    as: "report"
});

db.ManufacturingPlantProjectReportOrders.hasMany(db.ManufacturingPlantProjectPaymentDetails, {
    foreignKey: "mfg_order_id",
    sourceKey: "id",
    as: "paymentDetails"
});

db.ManufacturingPlantProjectPaymentDetails.belongsTo(db.ManufacturingPlantProjectReportOrders, {
    foreignKey: "mfg_order_id",
    targetKey: "id",
    as: "order"
});


db.NewsArticles.hasMany(db.PriceTrendsArticleMapping, {
  foreignKey: "ArticleID",
  as: "pt_articles"
});

db.PriceTrendsArticleMapping.belongsTo(db.NewsArticles, {
  foreignKey: "ArticleID",
  as: "news_articles"
});


db.MarketResearchReport.hasMany(db.PriceTrendsMrrMapping, {
  foreignKey: "MrrReportID",
  as: "pt_mfg_report"
});

db.PriceTrendsMrrMapping.belongsTo(db.MarketResearchReport, {
  foreignKey: "MrrReportID",
  as: "mfg_report_detail"
});

db.ProductionCostReports.hasMany(db.PriceTrendsPCRMapping, {
  foreignKey: "PCReportID",
  as: "pt_pcr_report"
});

db.PriceTrendsPCRMapping.belongsTo(db.ProductionCostReports, {
  foreignKey: "PCReportID",
  as: "pcr_report_detail"
});

db.ProductionCostReportOrders.hasMany(db.ProductionCostReportPaymentDetails, {
    foreignKey: "pcr_order_id",
    sourceKey: "id",
    as: "paymentDetails"
});

db.ProductionCostReportPaymentDetails.belongsTo(db.ProductionCostReportOrders, {
    foreignKey: "pcr_order_id",
    targetKey: "id",
    as: "order"
});

db.CommodityNewsLetters.hasMany(db.CommodityNewsLetterImages, {foreignKey: 'commodity_newsletter_id',as: 'commodity_newsletter_images'});
db.CommodityNewsLetterImages.belongsTo(db.CommodityNewsLetters, {foreignKey: 'commodity_newsletter_id', as: 'commodity_newsletter'});

db.Registrations.hasOne(db.UserProfile, {
  foreignKey: 'RegistrationId',
  sourceKey: 'RegistrationID',
  as: 'user_profile'
});
db.UserProfile.belongsTo(db.Registrations, {
  foreignKey: 'RegistrationId',
  targetKey: 'RegistrationID',
  as: 'registration'
});

// ReportAuthor <-> Categories (many-to-many via report_author_category_mapping)
db.ReportAuthor.hasMany(db.ReportAuthorCategoryMapping, {
  foreignKey: 'author_id',
  sourceKey: 'id',
  as: 'author_category_mappings',
});
db.ReportAuthorCategoryMapping.belongsTo(db.ReportAuthor, {
  foreignKey: 'author_id',
  targetKey: 'id',
  as: 'author',
});
db.Categories.hasMany(db.ReportAuthorCategoryMapping, {
  foreignKey: 'CategoryId',
  sourceKey: 'CategoryId',
  as: 'author_mappings',
});
db.ReportAuthorCategoryMapping.belongsTo(db.Categories, {
  foreignKey: 'CategoryId',
  targetKey: 'CategoryId',
  as: 'category',
});

// MarketResearchReport <-> ReportAuthor (many-to-many via mrr_author_mapping)
db.MarketResearchReport.hasMany(db.MrrAuthorMapping, {
  foreignKey: 'MRRReportId',
  sourceKey: 'ReportId',
  as: 'mrr_author_mappings',
});
db.MrrAuthorMapping.belongsTo(db.MarketResearchReport, {
  foreignKey: 'MRRReportId',
  targetKey: 'ReportId',
  as: 'mrr_report',
});
db.ReportAuthor.hasMany(db.MrrAuthorMapping, {
  foreignKey: 'author_id',
  sourceKey: 'id',
  as: 'mrr_author_mappings',
});
db.MrrAuthorMapping.belongsTo(db.ReportAuthor, {
  foreignKey: 'author_id',
  targetKey: 'id',
  as: 'author',
});

// ProductionCostReports <-> ReportAuthor (many-to-many via pcr_author_mapping)
db.ProductionCostReports.hasMany(db.PcrAuthorMapping, {
  foreignKey: 'PCReportID',
  sourceKey: 'PCReportID',
  as: 'pcr_author_mappings',
});
db.PcrAuthorMapping.belongsTo(db.ProductionCostReports, {
  foreignKey: 'PCReportID',
  targetKey: 'PCReportID',
  as: 'pcr_report',
});
db.ReportAuthor.hasMany(db.PcrAuthorMapping, {
  foreignKey: 'author_id',
  sourceKey: 'id',
  as: 'pcr_author_mappings',
});
db.PcrAuthorMapping.belongsTo(db.ReportAuthor, {
  foreignKey: 'author_id',
  targetKey: 'id',
  as: 'author',
});

// NewsArticles <-> ReportAuthor (many-to-many via news_article_author_mapping)
db.NewsArticles.hasMany(db.NewsArticleAuthorMapping, {
  foreignKey: 'ArticleID',
  sourceKey: 'ArticleID',
  as: 'news_article_author_mappings',
});
db.NewsArticleAuthorMapping.belongsTo(db.NewsArticles, {
  foreignKey: 'ArticleID',
  targetKey: 'ArticleID',
  as: 'news_article',
});
db.ReportAuthor.hasMany(db.NewsArticleAuthorMapping, {
  foreignKey: 'author_id',
  sourceKey: 'id',
  as: 'news_article_author_mappings',
});
db.NewsArticleAuthorMapping.belongsTo(db.ReportAuthor, {
  foreignKey: 'author_id',
  targetKey: 'id',
  as: 'author',
});

// Blogs <-> ReportAuthor (many-to-many via blog_author_mapping)
db.Blogs.hasMany(db.BlogAuthorMapping, {
  foreignKey: 'BlogID',
  sourceKey: 'BlogID',
  as: 'blog_author_mappings',
});
db.BlogAuthorMapping.belongsTo(db.Blogs, {
  foreignKey: 'BlogID',
  targetKey: 'BlogID',
  as: 'blog',
});
db.ReportAuthor.hasMany(db.BlogAuthorMapping, {
  foreignKey: 'author_id',
  sourceKey: 'id',
  as: 'blog_author_mappings',
});
db.BlogAuthorMapping.belongsTo(db.ReportAuthor, {
  foreignKey: 'author_id',
  targetKey: 'id',
  as: 'author',
});

// Products <-> ReportAuthor (many-to-many via product_author_mapping)
db.Products.hasMany(db.ProductAuthorMapping, {
  foreignKey: 'ProductID',
  sourceKey: 'ProductID',
  as: 'product_author_mappings',
});
db.ProductAuthorMapping.belongsTo(db.Products, {
  foreignKey: 'ProductID',
  targetKey: 'ProductID',
  as: 'product',
});
db.ReportAuthor.hasMany(db.ProductAuthorMapping, {
  foreignKey: 'author_id',
  sourceKey: 'id',
  as: 'product_author_mappings',
});
db.ProductAuthorMapping.belongsTo(db.ReportAuthor, {
  foreignKey: 'author_id',
  targetKey: 'id',
  as: 'author',
});

// Products <-> ProductLanguageVersion (one-to-many)
db.Products.hasMany(db.ProductLanguageVersion, {
  foreignKey: 'ProductID',
  sourceKey: 'ProductID',
  as: 'language_versions',
});
db.ProductLanguageVersion.belongsTo(db.Products, {
  foreignKey: 'ProductID',
  targetKey: 'ProductID',
  as: 'product',
});

// ---------------------------------------------------------------------------
// RBAC associations
// ---------------------------------------------------------------------------
if (db.Modules && db.Permissions) {
  db.Modules.hasMany(db.Permissions, { foreignKey: 'ModuleID', sourceKey: 'ModuleID', as: 'permissions' });
  db.Permissions.belongsTo(db.Modules, { foreignKey: 'ModuleID', targetKey: 'ModuleID', as: 'module' });
}

if (db.Roles && db.Permissions && db.RolePermissions) {
  db.Roles.belongsToMany(db.Permissions, {
    through: db.RolePermissions, foreignKey: 'RoleID', otherKey: 'PermissionID', as: 'permissions',
  });
  db.Permissions.belongsToMany(db.Roles, {
    through: db.RolePermissions, foreignKey: 'PermissionID', otherKey: 'RoleID', as: 'roles',
  });
  db.Roles.hasMany(db.RolePermissions, { foreignKey: 'RoleID', sourceKey: 'RoleID', as: 'role_permissions' });
  db.RolePermissions.belongsTo(db.Roles, { foreignKey: 'RoleID', targetKey: 'RoleID', as: 'role' });
  db.RolePermissions.belongsTo(db.Permissions, { foreignKey: 'PermissionID', targetKey: 'PermissionID', as: 'permission' });
}

if (db.SystemUsers && db.Roles && db.SystemUserRoles) {
  db.SystemUsers.belongsToMany(db.Roles, {
    through: db.SystemUserRoles, foreignKey: 'SystemUserID', otherKey: 'RoleID', as: 'roles',
  });
  db.Roles.belongsToMany(db.SystemUsers, {
    through: db.SystemUserRoles, foreignKey: 'RoleID', otherKey: 'SystemUserID', as: 'system_users',
  });
  db.SystemUsers.hasMany(db.SystemUserRoles, { foreignKey: 'SystemUserID', sourceKey: 'SystemUserID', as: 'user_roles' });
  db.SystemUserRoles.belongsTo(db.Roles, { foreignKey: 'RoleID', targetKey: 'RoleID', as: 'role' });
}

return db;
};
