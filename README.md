# Campus Supply

DevOps Assignment 01 covers two problems in one project. Five developers need to edit a shared store safely, and the team wants to shorten manual testing and deployment.

## Try the shop

Open site/index.html in a browser. Add two notebooks and a pen set. Enter SAVE10. The subtotal is ₹210, the discount is ₹21 and checkout shows ₹189. Orders are simulated and disappear on refresh.

Run the five tests with Node.js 22 and serve the site with Docker.

```sh
node --test
docker build -t campus-shop .
docker run --rm -p 127.0.0.1:18761:80 campus-shop
```

Visit http://127.0.0.1:18761 and press Ctrl+C in the terminal to stop the server.

## Q1 — Git collaboration

Run `git log --graph --oneline --all` to see how feature/store and feature/tests branched from the same commit and merged into main. Five contributors can use separate branches for catalog, cart, coupons, tests and deployment.

For example, start a pricing change from the latest main.

```sh
git switch main
git pull --ff-only
git switch -c feature/prices
# Edit site/cart.js and update the expected prices in cart.test.js
node --test
git add site/cart.js cart.test.js
git commit -m "Update notebook price and tests"
git push -u origin feature/prices
```

Open a pull request. If another developer changed the same line, run `git fetch origin` and `git merge origin/main` on your branch. Inspect conflicts with `git status`, agree on the intended price, remove conflict markers and rerun tests. Stage resolved files, commit and push. Ask a teammate to review the diff. Where available, require review and passing checks on main and block force pushes.

Git can merge changes that still break the shop. Tests catch errors such as an outdated discount calculation. To undo a bad ordinary commit on a repair branch, use `git revert <commit-id>` and submit a pull request. Git cannot guarantee recovery of uncommitted edits.

## Q2 — Automated testing and deployment

GitHub Actions runs .github/workflows/shop.yml on pushes and pull requests. A failed test stops the build. If tests pass, Docker packages the site with Nginx. The runner starts a temporary container and checks that both HTML and JavaScript are served. A passing push to main also creates the tested-storefront download under Actions.

This is a temporary staging deployment. The runner is discarded after the job. No public site or payment service is configured. For a demonstration, change an expected total on a practice branch, push and inspect the failed test under Actions. Correct it and push again to see the checks pass.
