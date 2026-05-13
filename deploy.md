```shell
sudo apt update
sudo apt upgrade -y
sudo apt install nginx

curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

nvm install v22.10.0

npm install -g pm2
npm install --global corepack@latest
corepack enable pnpm

mkdir -p ~/.postgresql && \
wget "https://storage.yandexcloud.net/cloud-certs/CA.pem" \
    --output-document ~/.postgresql/root.crt && \
chmod 0600 ~/.postgresql/root.crt

git clone https://gitlab.com/new-dawn1/svod/monorepo.git
cd monorepo

pnpm install

export NODE_OPTIONS="--max-old-space-size=8192"

pnpm run build

pm2 start npm --name web -- start
pm2 start npm --name api -- start

pm2 startup

pm2 save

sudo vim /etc/nginx/sites-available/dev.svod.ru
```

```nginx configuration
upstream nestjs_upstream {
    server 127.0.0.1:8080;
    keepalive 64;
}

upstream nextjs_upstream {
    server 127.0.0.1:3000;
    keepalive 64;
}

server {
    listen 80;
    server_name dev.svod.ru;
    
    # Compression
    gzip on;
    gzip_proxied any;
    gzip_comp_level 4;
    gzip_types text/css application/javascript image/svg+xml;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-XSS-Protection "1; mode=block";
    add_header X-Content-Type-Options "nosniff";
    
    location /api {
        proxy_pass http://nestjs_upstream;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;

        # Proxy headers
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;        
                
        proxy_read_timeout 300s; 
        proxy_connect_timeout 75s;
        
        proxy_buffering off;
        proxy_request_buffering off;
    }
    
    location /api/storage/upload {
        client_max_body_size 512M;
        client_body_buffer_size    128K;
        proxy_pass http://nestjs_upstream;
        proxy_pass_request_headers on;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-FILE $request_body_file;
    
        proxy_set_body off;
    
        proxy_redirect  off;
    
        proxy_read_timeout 300s; 
        proxy_connect_timeout 75s;
        
        proxy_buffering off;
        proxy_request_buffering off;
    }

    location / {
        proxy_pass http://nextjs_upstream;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;

        # Proxy headers
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;        
                
        proxy_read_timeout 300s; 
        proxy_connect_timeout 75s;
        
        proxy_buffering off;
        proxy_request_buffering off;
    }
}
```

```shell
sudo ln -s /etc/nginx/sites-available/dev.svod.ru /etc/nginx/sites-enabled/

sudo nginx -t

sudo systemctl restart nginx
```

```shell
sudo apt-get install letsencrypt certbot python3-certbot-nginx
sudo ufw allow 'Nginx Full'
```

```shell
sudo certbot --nginx -d dev.svod.ru
sudo certbot renew --dry-run 
```
