# Configuração do Firebase

## Como obter as credenciais:

1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Crie um novo projeto (ou use um existente)
3. Vá para "Projeto Settings" → "Sua aplicação" → "Configuração"
4. Copie os valores para o arquivo `.env`

## Estrutura do Firestore:

### Collections necessárias:
- `users` - Perfis de usuários
- `championships` - Campeonatos
- `pilots` - Pilotos
- `rounds` - Rodadas
- `matches` - Confrontos
- `sharkTank` - Pilotos Shark Tank
- `history` - Histórico de eventos
- `permissions` - Permissões de acesso

### Exemplo de documento `championships`:
```json
{
  "ownerId": "user_uid",
  "name": "Campeonato Maio 2024",
  "description": "Descrição do campeonato",
  "pilotsCount": 0,
  "status": "active",
  "createdAt": "2024-05-07",
  "updatedAt": "2024-05-07"
}
```

### Exemplo de documento `pilots`:
```json
{
  "championshipId": "champ_id",
  "name": "João Silva",
  "position": 1,
  "points": 0,
  "wins": 0,
  "losses": 0,
  "createdAt": "2024-05-07"
}
```

### Exemplo de documento `rounds`:
```json
{
  "championshipId": "champ_id",
  "roundNumber": 1,
  "status": "pending",
  "createdAt": "2024-05-07"
}
```

### Exemplo de documento `matches`:
```json
{
  "championshipId": "champ_id",
  "roundId": "round_id",
  "pilot1Id": "pilot_id_1",
  "pilot2Id": "pilot_id_2",
  "pilot1": { "id": "", "name": "João" },
  "pilot2": { "id": "", "name": "Maria" },
  "status": "pending",
  "result": null,
  "createdAt": "2024-05-07"
}
```

### Exemplo de documento `permissions`:
```json
{
  "userId": "user_uid",
  "championshipId": "champ_id",
  "role": "owner|editor|viewer",
  "userName": "João Silva",
  "userEmail": "joao@example.com",
  "createdAt": "2024-05-07"
}
```

## Regras de Segurança do Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }

    // Championships
    match /championships/{champId} {
      allow read: if exists(/databases/$(database)/documents/permissions/$(request.auth.uid)_$(champId));
      allow write: if getPermission(champId) == 'owner';
    }

    // Pilots
    match /pilots/{pilotId} {
      allow read: if canAccessChampionship(resource.data.championshipId);
      allow write: if hasEditAccess(resource.data.championshipId);
    }

    // Rounds
    match /rounds/{roundId} {
      allow read: if canAccessChampionship(resource.data.championshipId);
      allow write: if hasEditAccess(resource.data.championshipId);
    }

    // Matches
    match /matches/{matchId} {
      allow read: if canAccessChampionship(resource.data.championshipId);
      allow write: if hasEditAccess(resource.data.championshipId);
    }

    // Permissions
    match /permissions/{permId} {
      allow read: if isOwner(resource.data.championshipId) || request.auth.uid == resource.data.userId;
      allow write: if isOwner(resource.data.championshipId);
      allow delete: if isOwner(resource.data.championshipId);
    }

    // History
    match /history/{historyId} {
      allow read: if canAccessChampionship(resource.data.championshipId);
      allow write: if hasEditAccess(resource.data.championshipId);
    }

    // Shark Tank
    match /sharkTank/{pilotId} {
      allow read: if canAccessChampionship(resource.data.championshipId);
      allow write: if hasEditAccess(resource.data.championshipId);
    }

    // Helper functions
    function getPermission(champId) {
      return get(/databases/$(database)/documents/permissions/$(request.auth.uid)_$(champId)).data.role;
    }

    function canAccessChampionship(champId) {
      return exists(/databases/$(database)/documents/permissions/$(request.auth.uid)_$(champId));
    }

    function hasEditAccess(champId) {
      let role = getPermission(champId);
      return role == 'owner' || role == 'editor';
    }

    function isOwner(champId) {
      return getPermission(champId) == 'owner';
    }
  }
}
```

## Autenticação:

### Google Sign-In:
1. Vá para "Authentication" → "Sign-in method"
2. Ative "Google"
3. Adicione domínios autorizados na aba "Authorized domains"

### Email/Senha:
1. Vá para "Authentication" → "Sign-in method"
2. Ative "Email/Password"

## Variáveis de Ambiente:

Copie e preencha no arquivo `.env`:
```
VITE_FIREBASE_API_KEY=seu_api_key
VITE_FIREBASE_AUTH_DOMAIN=seu_auth_domain
VITE_FIREBASE_PROJECT_ID=seu_project_id
VITE_FIREBASE_STORAGE_BUCKET=seu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id
VITE_FIREBASE_APP_ID=seu_app_id
VITE_FIREBASE_MEASUREMENT_ID=seu_measurement_id
```
