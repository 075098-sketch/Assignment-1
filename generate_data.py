import random,json,datetime,pathlib,copy
r=random.Random(42); root=pathlib.Path(__file__).parent
cities=['Delhi','Mumbai','Pune','Gurugram','Jaipur']; cats=['Grocery','Household','Personal Care','Stationery','Electronics']; names=['Rice','Detergent','Soap','Notebook','USB Cable']
c=[dict(customer_id=i,first_name=r.choice(['Aman','Neha','Priya','Rohan','Isha','Arjun']),last_name=r.choice(['Sharma','Gupta','Patel','Singh']),city=r.choice(cities),points=r.randint(0,3000)) for i in range(1,101)]
p=[dict(product_id=i,name=f'{names[(i-1)%5]} Variant {(i-1)//5+1}',category=cats[(i-1)%5],quantity_in_stock=r.randint(10,200),unit_price=r.randint(5,200)*10) for i in range(1,51)]
o=[dict(order_id=i,customer_id=r.randint(1,100),order_date={'$date':(datetime.date(2026,1,1)+datetime.timedelta(days=r.randrange(330))).isoformat()+'T00:00:00Z'},status=r.choice(['Processed','Shipped','Delivered'])) for i in range(1,301)]
items=[]
for i in range(1,301):
 for j in r.sample(range(1,51),2 if i<=200 else 1): items.append(dict(order_id=i,product_id=j,quantity=r.randint(1,5),unit_price=p[j-1]['unit_price']))
c[0]['city']=None;c[1]['city']='delhi';c.append(copy.deepcopy(c[2]));p[0]['unit_price']=str(p[0]['unit_price']);o[0]['customer_id']=999;items[0]['quantity']=-2;items.append(copy.deepcopy(items[1]))
for name,data in [('customers',c),('products',p),('orders',o),('order_items',items)]:
 (root/(name+'.json')).write_text(json.dumps(data,indent=2));print(name,len(data))
