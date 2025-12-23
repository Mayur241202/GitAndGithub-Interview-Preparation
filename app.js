// --- DATA: THE 40 GIT & GITHUB QUESTIONS ---

const questionsData = [

// ⭐ Git Basics

{
  category: "Basics",
  q: "What is Git?",
  a: "Git is a distributed version control system that tracks changes in source code during software development. It allows multiple developers to collaborate without overwriting each other's work and maintains a complete history of every change.",
  code: `# Check Git version
git --version

# Initialize a new Git repository
git init`
},

{
  category: "Basics",
  q: "Difference between Git and GitHub?",
  a: "Git is version control software installed locally on your computer that tracks changes. GitHub is a cloud hosting service (website) that hosts Git repositories online, enabling team collaboration, pull requests, and code sharing.",
  code: `# Git (Local)
git commit -m "message"
git branch feature

# GitHub (Remote)
git push origin main
git clone https://github.com/user/repo.git`
},

{
  category: "Basics",
  q: "What is a version control system?",
  a: "A version control system is a tool that tracks every change made to your code files over time, allowing you to see history, revert to old versions, and work safely with teams. It's like Google Docs history but for code.",
  code: `# Instead of messy file copies:
project-v1.js
project-v2.js
project-final-FINAL.js

# Use Git:
git log  # See all versions in one folder`
},

{
  category: "Basics",
  q: "Why do we use Git?",
  a: "We use Git to track code changes like save points, collaborate with teams without conflicts, revert mistakes quickly, maintain project history, and work offline. It prevents 'file overwrite disasters' and helps manage multiple features in parallel.",
  code: `# Benefits in action:
git log           # See who changed what, when
git checkout abc123  # Go back to old version
git branch feature   # Work on new feature safely`
},

{
  category: "Basics",
  q: "What is a repository?",
  a: "A repository (repo) is a project folder that Git watches, containing your code files plus a hidden .git folder that stores the complete history of all changes, branches, and commits.",
  code: `# Create a repository
git init  # Creates .git folder (the history vault)

# Check repo status
git status`
},

{
  category: "Basics",
  q: "What is a local repository?",
  a: "A local repository is the Git repo on your own computer where you write code and commit changes. It has the full project history stored in the .git folder, allowing you to work offline.",
  code: `# Your local machine
git init my-project
cd my-project
git add .
git commit -m "First commit"  # Saved locally`
},

{
  category: "Basics",
  q: "What is a remote repository?",
  a: "A remote repository is the Git repo stored on a server like GitHub, GitLab, or Bitbucket. It acts as a backup and allows team members to share code by pushing and pulling changes.",
  code: `# Connect local to remote
git remote add origin https://github.com/user/repo.git

# Upload to remote
git push origin main`
},

// ⭐ Core Git Concepts

{
  category: "Core",
  q: "What is git init?",
  a: "git init creates a new empty Git repository in your current folder. It initializes a hidden .git directory that will track all changes, branches, and commits for that project.",
  code: `mkdir my-app
cd my-app
git init  # Creates .git folder
# Now Git is watching this folder!`
},

{
  category: "Core",
  q: "What is git clone?",
  a: "git clone downloads a complete copy of a remote repository (from GitHub) to your local machine, including all files, history, and branches. It's how you start working on existing team projects.",
  code: `# Clone a GitHub repo
git clone https://github.com/facebook/react.git

# Creates 'react' folder with full history`
},

{
  category: "Core",
  q: "What is git status?",
  a: "git status shows the current state of your working directory and staging area. It displays which files are changed (red), which are staged for commit (green), and which branch you're on.",
  code: `git status

# Output example:
# Modified:   app.js    (red - not staged)
# Added:      README.md (green - staged)`
},

{
  category: "Core",
  q: "What is git add?",
  a: "git add moves changes from your working directory to the staging area (shopping cart). It tells Git 'I want to save these specific files in my next commit'. You choose what to commit.",
  code: `git add app.js          # Stage one file
git add .               # Stage all changes
git add *.js            # Stage all JS files`
},

{
  category: "Core",
  q: "What is git commit?",
  a: "git commit saves the staged changes as a permanent snapshot in your repository history. Each commit has a unique ID, timestamp, author name, and a message describing what changed.",
  code: `git add .
git commit -m "Fix login bug"

# Creates a save point with message`
},

{
  category: "Core",
  q: "What is git push?",
  a: "git push uploads your local commits to a remote repository like GitHub. It shares your changes with the team and backs up your work to the cloud.",
  code: `# Upload commits to GitHub
git push origin main

# origin = remote name
# main = branch name`
},

{
  category: "Core",
  q: "What is git pull?",
  a: "git pull downloads the latest changes from a remote repository and automatically merges them into your current branch. It's git fetch + git merge combined in one command.",
  code: `# Get teammate's latest work
git pull origin main

# Always pull before starting work!`
},

{
  category: "Core",
  q: "Difference between git pull and git fetch?",
  a: "git fetch downloads remote changes but doesn't merge them—you preview first. git pull downloads and auto-merges immediately. Fetch is safer; pull is faster.",
  code: `# Fetch (safe, preview first)
git fetch origin
git log origin/main  # Check changes
git merge origin/main

# Pull (fast, auto-merge)
git pull origin main`
},

// ⭐ Branching & Merging

{
  category: "Branching",
  q: "What is a branch in Git?",
  a: "A branch is a separate line of development in your project. It's like a parallel universe where you can experiment with new features without affecting the stable main code.",
  code: `# Create and switch to new branch
git checkout -b feature-login

# Work here safely, main is untouched`
},

{
  category: "Branching",
  q: "Why are branches used?",
  a: "Branches allow multiple people to work on different features simultaneously without conflicts. You can develop, test, and fix bugs in isolation, then merge into main only when ready.",
  code: `main        ----o----o----o (stable)
                 \\
feature-login    ----o----o (new work)`
},

{
  category: "Branching",
  q: "What is git branch?",
  a: "git branch lists all branches in your repo. With a name argument, it creates a new branch. The current branch is marked with an asterisk.",
  code: `git branch              # List all branches
git branch feature-ui   # Create new branch
git branch -d old-branch  # Delete branch`
},

{
  category: "Branching",
  q: "What is git checkout?",
  a: "git checkout switches between branches or restores files. It moves your working directory to the selected branch's state. Use -b flag to create and switch in one command.",
  code: `git checkout main          # Switch to main
git checkout -b new-branch # Create + switch
git checkout -- file.js    # Discard changes`
},

{
  category: "Branching",
  q: "What is git merge?",
  a: "git merge combines changes from one branch into another. You switch to the target branch (like main), then merge the feature branch. Git auto-combines if there are no conflicts.",
  code: `git checkout main
git merge feature-login

# feature-login changes now in main`
},

{
  category: "Branching",
  q: "What is merge conflict?",
  a: "A merge conflict occurs when Git cannot automatically combine changes because two branches edited the same part of the same file differently. Git stops and asks you to manually choose which version to keep.",
  code: `<<<<<<< HEAD
Hello World!    (your change)
=======
Hi everyone!    (teammate's change)
>>>>>>> feature-branch

# Edit to keep one, then git add + commit`
},

{
  category: "Branching",
  q: "How do you resolve merge conflicts?",
  a: "Open the conflicted file, find the conflict markers (<<<, ===, >>>), manually edit to keep the desired code, remove the markers, then git add the file and git commit to complete the merge.",
  code: `# 1. Open conflicted file
# 2. Edit and remove markers
# 3. Save file
git add file.js
git commit -m "Resolve merge conflict"`
},

// ⭐ GitHub-Specific

{
  category: "GitHub",
  q: "What is GitHub?",
  a: "GitHub is a cloud-based platform that hosts Git repositories online. It provides web features like pull requests, issue tracking, and collaboration tools, making it easy for teams to share and review code.",
  code: `# Git = Local software
# GitHub = Cloud hosting website

git push origin main  # Upload to GitHub`
},

{
  category: "GitHub",
  q: "What is a fork?",
  a: "A fork is your personal copy of someone else's GitHub repository. It lets you experiment with changes safely without affecting the original project, commonly used for open-source contributions.",
  code: `# On GitHub: Click "Fork" button
# Clone your fork
git clone https://github.com/YOU/their-repo.git

# Make changes, push to YOUR fork`
},

{
  category: "GitHub",
  q: "What is a pull request (PR)?",
  a: "A pull request is a GitHub feature where you propose changes from your branch to be reviewed and merged into another branch (usually main). It creates a discussion page for code review before merging.",
  code: `# Workflow:
git push origin feature-login
# On GitHub: Click "Create Pull Request"
# Team reviews, approves
# Merge button combines into main`
},

{
  category: "GitHub",
  q: "What is code review?",
  a: "Code review is the process where team members examine your code changes (in a pull request) before merging. They check for bugs, suggest improvements, and ensure code quality standards.",
  code: `# In a Pull Request:
# Reviewer comments on specific lines
# "This logic looks good!"
# "Consider using const instead of var"
# Developer fixes, pushes updates`
},

{
  category: "GitHub",
  q: "Difference between fork and clone?",
  a: "Fork creates a copy of someone's repo on YOUR GitHub account (online). Clone downloads a repo from GitHub to your local machine. You fork others' projects; you clone your own or your forks.",
  code: `# Fork: GitHub button (their repo → your account)
# Clone: Terminal command (GitHub → your computer)

git clone https://github.com/user/repo.git`
},

// ⭐ Undo & History

{
  category: "History",
  q: "What is git log?",
  a: "git log shows the commit history of your repository, displaying commit IDs, authors, dates, and messages. It helps you see what changed, when, and by whom.",
  code: `git log                # Full history
git log --oneline      # Compact view
git log --graph        # Visual branch tree`
},

{
  category: "History",
  q: "What is git diff?",
  a: "git diff shows the exact line-by-line differences between versions. It compares working directory vs staged, or commit vs commit, highlighting what was added (green) or removed (red).",
  code: `git diff               # Working vs Staged
git diff --staged      # Staged vs Last Commit
git diff abc123 def456 # Compare two commits`
},

{
  category: "History",
  q: "What is git reset?",
  a: "git reset moves the current branch pointer backward to a previous commit, effectively 'undoing' commits. --soft keeps changes staged, --mixed unstages them, --hard deletes them completely.",
  code: `git reset --soft HEAD~1   # Undo commit, keep changes
git reset --mixed HEAD~1  # Undo + unstage
git reset --hard HEAD~1   # Undo + delete (dangerous!)`
},

{
  category: "History",
  q: "Difference between git reset and git revert?",
  a: "git reset erases commit history (rewrites history, risky for shared branches). git revert creates a new commit that undoes a previous commit (safer, keeps history intact).",
  code: `# Reset (rewrite history)
git reset --hard abc123  # Deletes commits after abc123

# Revert (new commit that undoes)
git revert abc123  # Creates opposite commit`
},

{
  category: "History",
  q: "What is git stash?",
  a: "git stash temporarily saves your uncommitted changes and cleans your working directory. It's like putting work in a drawer—useful when you need to switch branches quickly without committing.",
  code: `git stash        # Save current changes
git checkout main  # Switch branch (clean)
git stash pop    # Restore saved changes`
},

// ⭐ Collaboration & Workflow

{
  category: "Workflow",
  q: "What is Git workflow?",
  a: "Git workflow is a set of rules/patterns for how teams use branches, commits, and merges. Common workflows include Feature Branch (create branch per feature), GitFlow (complex with release branches), and Trunk-Based (frequent small merges to main).",
  code: `# Feature Branch Workflow:
git checkout -b feature-x
# Work, commit
git push origin feature-x
# Create PR → Review → Merge to main`
},

{
  category: "Workflow",
  q: "What is GitHub Flow?",
  a: "GitHub Flow is a simple workflow: create a branch from main, make changes, open a pull request for review, merge after approval, deploy immediately. It's lightweight and suits continuous deployment.",
  code: `main (always deployable)
  |
  ├─ feature-login (PR #1)
  ├─ fix-bug (PR #2)
  └─ merge → deploy`
},

{
  category: "Workflow",
  q: "What is .gitignore?",
  a: ".gitignore is a special file that tells Git to ignore certain files and folders, preventing them from being tracked or uploaded. It's used for dependencies (node_modules), secrets (.env), and build outputs.",
  code: `# .gitignore file content:
node_modules/
.env
*.log
dist/

# Git will never track these files`
},

{
  category: "Workflow",
  q: "Why is .gitignore used?",
  a: "We use .gitignore to keep repos clean by excluding large dependencies, sensitive data (passwords, API keys), auto-generated files, and IDE settings. This prevents bloating the repo and accidentally exposing secrets.",
  code: `# Without .gitignore: 10,000 node_modules files!
# With .gitignore: Clean repo, only source code

# Common entries:
node_modules/
.env`
},

{
  category: "Workflow",
  q: "What is README.md?",
  a: "README.md is the main documentation file (Markdown format) displayed on GitHub repos. It explains what the project does, how to install, usage examples, and contribution guidelines.",
  code: `# README.md example:
# My Awesome Project
A tool that does X.

## Installation
\`\`\`
npm install
\`\`\`

## Usage
\`\`\`
node app.js
\`\`\``
},

// ⭐ Practical / Scenario-Based

{
  category: "Practical",
  q: "How do you push a project to GitHub?",
  a: "Create a repo on GitHub, initialize Git locally, add the remote URL, commit your files, and push. This uploads your local project to GitHub for the first time.",
  code: `# 1. On GitHub: Create new repo
# 2. Local terminal:
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/user/repo.git
git push -u origin main`
},

{
  category: "Practical",
  q: "How do you collaborate with a team using GitHub?",
  a: "Clone the team repo, create a feature branch for your work, commit changes, push to GitHub, open a pull request for review, address feedback, and merge after approval. Always pull before starting new work.",
  code: `# Daily team workflow:
git pull origin main       # Get latest
git checkout -b my-feature
# Work, commit
git push origin my-feature
# Open PR on GitHub → Review → Merge`
},

{
  category: "Practical",
  q: "What challenges did you face while using Git and GitHub?",
  a: "Common challenges include: merge conflicts when two people edit the same file (resolved by manually editing), accidentally committing secrets (.gitignore fix), pushing to wrong branch (checkout correct branch), and understanding rebase vs merge (practice helps).",
  code: `# Challenge 1: Merge Conflict
# Solution: git status, edit file, git add, commit

# Challenge 2: Pushed .env file
# Solution: Add .gitignore, git rm --cached .env

# Challenge 3: Forgot to pull
# Solution: git pull --rebase origin main`
}

];

// --- RENDER LOGIC ---
const qList = document.getElementById('questions-list');

function renderQuestions(filter = "") {
  qList.innerHTML = "";

  questionsData.forEach((item, index) => {
    if (item.q.toLowerCase().includes(filter) || item.a.toLowerCase().includes(filter)) {
      
      // Determine tag color
      let tagClass = "tag-core";
      if (item.category === "Branching") tagClass = "tag-async";
      if (item.category === "GitHub") tagClass = "tag-web";
      if (item.category === "Practical") tagClass = "tag-web";
      
      const html = `
        <div class="accordion-item">
          <div class="accordion-header" onclick="toggleQ(this)">
            <span>
              <span class="tag ${tagClass}">${item.category}</span>
              ${index + 1}. ${item.q}
            </span>
            <span class="icon">+</span>
          </div>
          <div class="accordion-body">
            <div class="accordion-content">
              <p>${item.a}</p>
              <div class="code-container">
                <button class="copy-btn" onclick="copyCode(this)">Copy Script</button>
                <pre>${escapeHtml(item.code)}</pre>
              </div>
            </div>
          </div>
        </div>`;
      qList.insertAdjacentHTML('beforeend', html);
    }
  });
}

// Helper to escape HTML characters in code blocks
function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// --- INTERACTION FUNCTIONS ---
function showTab(tabId) {
  document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');

  // Find the button that calls this function and add active class
  const btns = document.querySelectorAll('.tab-btn');
  if (tabId === 'theory') btns[0].classList.add('active');
  else btns[1].classList.add('active');

  // Scroll to top
  window.scrollTo(0, 0);
}

function toggleQ(header) {
  const body = header.nextElementSibling;
  const icon = header.querySelector('.icon');

  if (body.style.maxHeight) {
    body.style.maxHeight = null;
    icon.innerText = "+";
  } else {
    body.style.maxHeight = body.scrollHeight + "px";
    icon.innerText = "-";
  }
}

function copyCode(btn) {
  const codeBlock = btn.nextElementSibling;
  const codeText = codeBlock.innerText;

  navigator.clipboard.writeText(codeText).then(() => {
    const originalText = btn.innerText;
    btn.innerText = "Copied!";
    btn.style.background = "#6cc24a";
    setTimeout(() => {
      btn.innerText = originalText;
      btn.style.background = "rgba(255,255,255,0.15)";
    }, 2000);
  });
}

function filterQuestions() {
  const input = document.getElementById('search').value.toLowerCase();
  renderQuestions(input);
}

// Initial Render
renderQuestions();