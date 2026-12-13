// Run in mongosh on the cleaned database. Values include all order statuses.
const retail = db.getSiblingDB('retail_store_db');
// 1. Gross order value and units ordered
printjson(retail.order_items.aggregate([{$match:{quantity:{$gt:0}}},{$group:{_id:null,total_revenue:{$sum:{$multiply:['$quantity','$unit_price']}},total_units_sold:{$sum:'$quantity'}}}]).toArray());
// 2. Top five products by ordered quantity
printjson(retail.order_items.aggregate([{$match:{quantity:{$gt:0}}},{$group:{_id:'$product_id',total_quantity:{$sum:'$quantity'}}},{$sort:{total_quantity:-1,_id:1}},{$limit:5},{$lookup:{from:'products',localField:'_id',foreignField:'product_id',as:'product_details'}},{$project:{_id:0,product_id:'$_id',product_name:{$arrayElemAt:['$product_details.name',0]},total_quantity:1}}]).toArray());
// 3. Customer distribution
printjson(retail.customers.aggregate([{$match:{customer_id:{$exists:true},city:{$exists:true,$nin:[null,'Unknown','']}}},{$group:{_id:'$city',total_customers:{$sum:1}}},{$sort:{total_customers:-1}},{$project:{_id:0,city:'$_id',total_customers:1}}]).toArray());
// 4. Order status distribution
printjson(retail.orders.aggregate([{$group:{_id:'$status',total_orders:{$sum:1}}},{$sort:{total_orders:-1}},{$project:{_id:0,order_status:'$_id',total_orders:1}}]).toArray());
// 5. Average order value
printjson(retail.order_items.aggregate([{$match:{quantity:{$gt:0}}},{$group:{_id:'$order_id',order_value:{$sum:{$multiply:['$quantity','$unit_price']}}}},{$group:{_id:null,average_order_value:{$avg:'$order_value'},total_orders:{$sum:1},total_revenue:{$sum:'$order_value'}}},{$project:{_id:0,average_order_value:{$round:['$average_order_value',2]},total_orders:1,total_revenue:1}}]).toArray());
