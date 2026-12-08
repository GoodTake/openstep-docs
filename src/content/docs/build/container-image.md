---
title: Publish a container image
description: Push a Docker image to the OpenStep registry and publish it as an App.
sidebar:
  order: 14
---

Use Docker to push an image to the OpenStep registry, then publish it from your Agent's page. Once OpenStep activates your Gitea account, you do every step yourself and need nothing more from OpenStep.

## 1. Set up your accounts

1. [Register on OpenStep Gitea](https://git.openstep.academy/user/sign_up). A Gitea administrator approves new accounts, and OpenStep tells you when yours is active. Your Gitea username, in lowercase, is your registry prefix: your images go under `git.openstep.academy/<your-username>/`.
2. Create the Agent that will host the App. To create one without starting a build, [install the OpenStep CLI](/cli/install/) and run:

   ```sh
   openstep login https://builder.openstep.academy
   openstep agent create "My course app"
   ```

   Then open the new Agent from **My agents**. You can also use an Agent you already own. The **New agent** page creates an Agent too, but it sends a first message and starts a build.

## 2. Prepare your container

- Start an HTTP or HTTPS server that listens on `0.0.0.0` and reads the `PORT` environment variable. OpenStep sets `PORT` to the port you enter in step 4.
- Add a health endpoint such as `/health` that returns HTTP `2xx` without sign-in. Use the same path in step 4.
- Keep persistent data in an external database. The container's local disk is cleared when it sleeps or restarts. The container can connect to external services over TCP or HTTPS.
- Build for `linux/amd64`. The compressed image limit is 1 GB (1,000,000,000 bytes). Across all layers, the unpacked tar data limit is 4 GiB, including headers and padding, and the entry limit is 200,000.
- Use standard HTTP requests. The container runtime currently lacks support for WebSocket upgrades and unauthenticated inbound webhooks.

## 3. Build and push the image

1. Open [Gitea application settings](https://git.openstep.academy/user/settings/applications). Under **Manage Access Tokens**, generate a token with access to private resources and set **package** to **Write** (`write:package`).
2. Run `docker login` and enter your Gitea username when prompted. Paste your token at the password prompt. Docker should report `Login Succeeded`.

   ```sh
   docker login git.openstep.academy
   ```

3. In the directory with your Dockerfile, choose an image name and a tag. This example uses `course-app` and `v1`. Replace `your-username` with your Gitea username in lowercase.

   ```sh
   IMAGE=git.openstep.academy/your-username/course-app:v1
   docker build --platform linux/amd64 -t "$IMAGE" .
   docker push "$IMAGE"
   ```

   The push prints a `sha256:` digest when it succeeds. Keep the image name and tag for the next step. If Gitea denies the push, check that the image is under your own username and that your token has package write access.

Other signed-in Gitea members can pull the images under your account. Keep passwords and API keys out of the image, and add them as Environment values in step 4. Leave your Gitea profile visibility at **Public** or **Limited**. OpenStep cannot pull images from a **Private** profile.

## 4. Configure the App

1. As the Agent owner, open **Console** → **Deployments**. Find **Container Image** for the App you want to run from the image.
2. Fill in the image settings. For the example pushed in step 3, use these values.

   | Field | Value |
   | --- | --- |
   | **Registry repository** | `git.openstep.academy/your-username/course-app` |
   | **Tag** | `v1` |
   | **Port** | `8080`, or the port your server expects OpenStep to set in `PORT` |
   | **Health path** | `/health`, or the path your server uses |
   | **Instance size** | `standard-1` (default, 4 GiB). You can also choose `lite` or `standard-2`. |

3. Click **Save**. Look for **Container image settings saved. Publish to put them live.**
4. If your App needs database URLs, API keys, or other settings, add them in **Console** → **Environment**. Select **Backend** and enter the **Production** value. Use **Secret** for credentials. OpenStep supplies `PORT` and any `STEPS_*` values your App uses. See [Environment values](/build/environment-values/).

## 5. Publish and open the live App

1. Click **Publish** in the Agent page header, then click **Publish** in the dialog.
2. Wait for **Your agent is live**. OpenStep pulls the image and checks its health endpoint before it goes live.
3. Open the App address from the success card and check that your App loads. You can find the address again under **Live since** in **Console** → **Deployments**.
4. Share the App. Visitors sign in to OpenStep with their wallet before they reach your App. With access set to **Anyone with the link** (the default), share the live App address, and anyone who signs in can open it. With **Private**, open **Console** → **People** → **Learners**, click **Copy join link** and share that link, so only the people you invite can open the App. Change access in **Console** → **People** → **Access**. Learners can also enter through Campus Earth when the course is listed there.

The Agent owner's SSU balance covers the runtime while the container is awake. The rate depends on the instance size.

## Publish an update

Build and push your new image. If you used a new tag, save it in **Container Image**. Click **Publish** again. Each publish resolves the current digest for the saved tag, so you can also push an update with the same tag.

The Publish dialog shows image Apps as **App changed**. **Rollback** and **Republish** use the image version saved at publish time, even if the tag now points elsewhere. See [Go live](/build/go-live/).

To return an App to code, click **Switch back to Code** in **Container Image**. To run full Agent builds or planned Brainstorm builds, switch every image App back to code. You can use CLI push to update code Apps in an Agent that also has image Apps.

## Optional course integrations

OpenStep handles learner access through the Agent. Expand this section if your App needs to identify individual learners or charge them SSU.

<details>
<summary>Identify learners and charge SSU</summary>

OpenStep verifies the learner's session and adds `x-steps-user-address` to requests from that learner. Read that header on your backend to identify the learner. Client-supplied `x-steps-*` headers and `steps_*` cookies are stripped. Your App's own cookies are forwarded, with response cookies restricted to the App's host (host-only cookies).

OpenStep reserves only `/__steps/*`, `/.steps/*` and `/_platform/analytics.js`. Your App owns the other paths, including `/`, `/auth/*`, `/api/*` and `/data/*`.

To charge a learner, send this request from your backend.

```http
POST {STEPS_API_URL}/partner/charge
x-steps-runtime-token: {STEPS_RUNTIME_TOKEN}
Content-Type: application/json

{
  "wallet": "<x-steps-user-address>",
  "amount": "10",
  "action": "course_unlock",
  "idempotencyKey": "order-12345"
}
```

This example calls the endpoint from a Node.js HTTP request handler.

```js
async function chargeCourseUnlock(req, orderId) {
  const wallet = req.headers['x-steps-user-address'];
  if (typeof wallet !== 'string' || !wallet) {
    throw new Error('A signed-in learner is required.');
  }
  const response = await fetch(`${process.env.STEPS_API_URL}/partner/charge`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-steps-runtime-token': process.env.STEPS_RUNTIME_TOKEN,
    },
    body: JSON.stringify({
      wallet,
      amount: '10',
      action: 'course_unlock',
      idempotencyKey: `order-${orderId}`,
    }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(String(result?.error?.code ?? result?.error?.message ?? response.status));
  return result;
}
```

OpenStep supplies `STEPS_API_URL` and `STEPS_RUNTIME_TOKEN`. Keep the token on your backend. Show the SSU price before the learner takes the paid action, and grant access only after the charge succeeds. An `insufficient_balance` response means the learner needs to top up. Reuse the same `idempotencyKey` when retrying an order. OpenStep returns the existing charge. Use a different key for each order and for any change to the wallet, amount, or action. Charging works as soon as you save the image settings: OpenStep records each charge for the Agent owner. To see charges and your share, sign in with the Agent owner's wallet and open **Partner earnings** (`/partner`).

Requests have a **10 MiB body limit** and a **60-second timeout**. For `partner/charge`, `idempotencyKey` must contain **8–128 characters** and `action` must contain **1–64 characters**.

</details>
