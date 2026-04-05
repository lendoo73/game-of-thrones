FROM public.ecr.aws/nginx/nginx:1.25
COPY build/ /usr/share/nginx/html
EXPOSE 80