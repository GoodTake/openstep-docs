---
title: Publish a container image
description: Push a Docker image to the OpenStep registry and publish it as an App.
sidebar:
  order: 14
---

Use Docker to push an image to the OpenStep registry, then publish it from your Agent's page. You can complete the process with Docker and your browser.

## 1. Get access from OpenStep

1. If you need a Gitea account, [register on OpenStep Gitea](https://git.openstep.academy/user/sign_up). A Gitea administrator must approve and activate new accounts before you can sign in. Note the username you chose.
2. Open the Agent that will host the App. If you need one, [create an Agent](/start/create-agent/). Use a course Agent or have the owner set access to **Private** in **Console** → **People** → **Access**.
3. Send OpenStep your Gitea username and the link to the Agent's work page. OpenStep uses your username to grant **Packages** write access to your partner registry organization. It uses the Agent link to authorize that Agent to publish images from the same organization.
4. Get your registry prefix from OpenStep, such as `git.openstep.academy/partner-example`. You can push once you have write access. The Agent owner can save the image settings and publish once OpenStep authorizes the Agent.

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

3. In the directory with your Dockerfile, choose an image name and a tag. This example uses `course-app` and `v1`. Replace `git.openstep.academy/partner-example` with the prefix OpenStep gave you.

   ```sh
   IMAGE=git.openstep.academy/partner-example/course-app:v1
   docker build --platform linux/amd64 -t "$IMAGE" .
   docker push "$IMAGE"
   ```

   The push prints a `sha256:` digest when it succeeds. Keep the image name and tag for the next step. If Gitea denies the push, check that you used the assigned prefix and that your Gitea account and token both have package write access.

## 4. Configure the App

1. As the Agent owner, open **Console** → **Deployments**. Find **Container Image** for the App you want to run from the image. If the section is missing, check that OpenStep authorized this Agent for your registry organization.
2. Fill in the image settings. For the example pushed in step 3, use these values.

   | Field | Value |
   | --- | --- |
   | **Registry repository** | `git.openstep.academy/partner-example/course-app` |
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
4. If access is **Private**, open **Console** → **People** → **Learners** and click **Copy join link**. Share the join link with your learners. If access is **Anyone with the link**, share the live App address. Learners can also enter through Campus Earth when the course is listed there.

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

OpenStep supplies `STEPS_API_URL` and `STEPS_RUNTIME_TOKEN`. Keep the token on your backend. Show the SSU price before the learner takes the paid action, and grant access only after the charge succeeds. An `insufficient_balance` response means the learner needs to top up. Reuse the same `idempotencyKey` when retrying an order. OpenStep returns the existing charge. Use a different key for each order and for any change to the wallet, amount, or action. Charges and the partner's share appear on **Partner earnings** (`/partner`).

Requests have a **10 MiB body limit** and a **60-second timeout**. For `partner/charge`, `idempotencyKey` must contain **8–128 characters** and `action` must contain **1–64 characters**.

</details>
