insert into user (name,password) values ("vijay","password") returning *;

select id, name , created_at from users;

update users set name = 'vijay' where id = 1 returning id,name

delete from users where id = 1 returning id;





# docker run -d \
  --name employee-redis \
  -p 6379:6379 \
  redis:7

docker exec -it employee-redis redis-cli ping

