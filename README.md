# COLUMI STUDIO 运维命令

## 一、更新 GitHub 命令

进入项目目录：

```bash
cd /root/Project/dh
```

查看当前修改：

```bash
git status
```

提交更新：

```bash
git add .
git commit -m "update website"
```

推送到 GitHub：

```bash
git push
```
检查远程仓库地址：

```bash
git remote -v
```

正常应显示：

```text
origin  https://github.com/woozykiss/columi.git (fetch)
origin  https://github.com/woozykiss/columi.git (push)
```

---

## 二、域名和 8080 端口启动 / 重启命令

项目路径：

```bash
/root/Project/dh
```

项目本地运行端口：

```text
127.0.0.1:3000
```

外部访问入口：

```text
http://woozy2.top
http://81.68.109.6:8080
```

### 1. 启动项目

```bash
cd /root/Project/dh

npm install

pm2 delete columi-site 2>/dev/null || true

pm2 start "npm run dev -- --host 127.0.0.1 --port 3000" \
  --name columi-site \
  --cwd /root/Project/dh

pm2 save
```

### 2. 重启项目

```bash
cd /root/Project/dh

pm2 restart columi-site
```

### 3. 重启 Nginx

```bash
nginx -t
systemctl restart nginx
```

### 4. 检查项目状态

```bash
pm2 status
```

### 5. 查看项目日志

```bash
pm2 logs columi-site
```

### 6. 测试本地 3000 服务

```bash
curl -I http://127.0.0.1:3000
```

### 7. 测试 8080 端口入口

```bash
curl -I http://127.0.0.1:8080
```

### 8. 测试域名入口

```bash
curl -I http://woozy2.top
```

### 9. 常用完整重启流程

```bash
cd /root/Project/dh

pm2 restart columi-site

nginx -t
systemctl restart nginx

pm2 status
curl -I http://127.0.0.1:3000
curl -I http://127.0.0.1:8080
curl -I http://woozy2.top
```