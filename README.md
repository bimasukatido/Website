mkdir web1_httpd_nama

cd web1_httpd_nama

nano Dockerfile

git clone link repo

docker build -t web1_httpd .

docker run -d -p 8081:80 --name web1 web1_httpd

---------------------------------------------------------------------------

cp web1_httpd_nama web2_httpd_nama

cd web2_httpd_nama

cd folder githubmu

nano style.css

cd ..

docker build -t web2_httpd .

docker run -d -p 8082:80 --name web2 web2_httpd

---------------------------------------------------------------------------

cp web2_httpd_nama web3_nginx_nama 

cd web3_nginx_nama

nano Dockerfile 

cd folder githubmu

nano style.css

cd ..

docker build -t web3_nginx .

docker run -d -p 8083:80 --name web3 web3_nginx 

---------------------------------------------------------------------------

cp web3_nginx_nama web4_nginx_nama

cd web4_nginx_nama

cd folder githubmu

nano style.css

cd ..

docker build -t web4 web4_nginx .

docker run -d -p 8084:80 --name web4 web4_nginx
