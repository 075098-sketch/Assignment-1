// Run in mongosh after importing the original JSON files.
// Review results before applying corrections. Keep a backup.
const retail = db.getSiblingDB('retail_store_db');
// Remove accidental empty records.
retail.customers.deleteMany({customer_id:{$exists:false}});
// Standardise city and fill missing city for valid customers.
retail.customers.updateMany({city:'delhi'},{$set:{city:'Delhi'}});
retail.customers.updateMany({customer_id:{$exists:true},city:null},{$set:{city:'Unknown'}});
// Identify duplicates; manually compare records before deleting one by its _id.
printjson(retail.customers.aggregate([{$group:{_id:'$customer_id',count:{$sum:1}}},{$match:{count:{$gt:1}}}]).toArray());
// Convert the known incorrect price.
retail.products.updateOne({product_id:1,unit_price:'830'},{$set:{unit_price:830}});
// Flag orphan orders without inventing a customer.
printjson(retail.orders.aggregate([{$lookup:{from:'customers',localField:'customer_id',foreignField:'customer_id',as:'customer_details'}},{$match:{customer_details:{$size:0}}}]).toArray());
retail.orders.updateOne({order_id:1,customer_id:999},{$set:{data_quality_status:'Invalid Customer Reference'}});
// Assumption: negative sign was a data entry error, not a return.
retail.order_items.updateOne({order_id:1,product_id:38,quantity:-2},{$set:{quantity:2}});
// Identify duplicate order items; compare and manually delete one identical record by _id.
printjson(retail.order_items.aggregate([{$group:{_id:{order_id:'$order_id',product_id:'$product_id'},count:{$sum:1}}},{$match:{count:{$gt:1}}}]).toArray());
