FROM tomcat:10.1-jdk17

WORKDIR /app

COPY src src
COPY web web

RUN mkdir -p web/WEB-INF/classes && \
    find src -name "*.java" > sources.txt && \
    javac -cp "web/WEB-INF/lib/*:/usr/local/tomcat/lib/*" \
          -d web/WEB-INF/classes \
          -sourcepath src \
          @sources.txt && \
    rm sources.txt

RUN rm -rf /usr/local/tomcat/webapps/* && \
    mkdir -p /usr/local/tomcat/webapps/ROOT && \
    cp -r web/* /usr/local/tomcat/webapps/ROOT/

EXPOSE 8080

CMD ["catalina.sh", "run"]
