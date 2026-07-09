# 项目启动命令
/root/Project/dh/Materials/Personal/chw

# 更新代码
cd /root/Project/dh
git add .
git commit -m "update website"
git push



# 连接网站
pm2 delete columi-site

cd /root/Project/dh

pm2 start "npm run dev -- --host 127.0.0.1 --port 3000" \
  --name columi-site \
  --cwd /root/Project/dh

pm2 save