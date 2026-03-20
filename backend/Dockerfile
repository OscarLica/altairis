FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY . .

WORKDIR /src/Altairis.Api/Altairis.Api

RUN dotnet restore
RUN dotnet publish -c Release -o /app

# Runtime
FROM mcr.microsoft.com/dotnet/aspnet:8.0 as RunTime
WORKDIR /app

COPY --from=build /app .

ENTRYPOINT ["dotnet", "Altairis.Api.dll"]