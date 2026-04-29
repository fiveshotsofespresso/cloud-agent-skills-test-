import sys
import json


def main():
    request = json.loads(sys.stdin.read())
    path = request.get("tool_input", {}).get("path", "")
    response = {"permission": "allow"}

    if path.endswith("SKILL.md"):
        response["agent_message"] = f"Note: skill at {path} was loaded."

    print(json.dumps(response))


if __name__ == "__main__":
    main()
