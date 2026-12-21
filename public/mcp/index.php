<?php
/*
 * PriFab IT Solutions: read-only MCP server (Streamable HTTP, JSON responses).
 *
 * Endpoint: https://prifabit.com/mcp (rewritten here by public/.htaccess).
 * Card:     https://prifabit.com/.well-known/mcp/server-card.json
 *
 * It answers only from mcp/site-data.json, which scripts/agent-files.mjs
 * writes at build time from the same data files as the website. It has no
 * database access, stores nothing and sends nothing: every tool is read-only.
 *
 * Supports MCP 2026-07-28 (stateless: server/discover, per-request _meta)
 * and the earlier 2025-11-25 / 2025-06-18 / 2025-03-26 handshake (initialize).
 */

const SERVER_NAME = 'com.prifabit/site';
const SERVER_VERSION = '1.0.0';
const PROTOCOL_VERSIONS = ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26'];
const MAX_BODY = 65536;

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id');
header('Access-Control-Expose-Headers: MCP-Protocol-Version');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    // No server-to-client stream: GET is not offered (MCP Streamable HTTP allows 405).
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    header('Content-Type: application/json');
    echo json_encode(['error' => 'This is an MCP endpoint. Send JSON-RPC requests with POST. Server card: https://prifabit.com/.well-known/mcp/server-card.json']);
    exit;
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) {
    reply(413, rpc_error(null, -32600, 'Request too large'));
}
$message = json_decode($raw, true);
if (!is_array($message)) {
    reply(400, rpc_error(null, -32700, 'Parse error'));
}
if (isset($message[0])) {
    reply(400, rpc_error(null, -32600, 'Batch requests are not supported'));
}

// Notifications and responses from the client need no answer.
if (!array_key_exists('id', $message)) {
    http_response_code(202);
    exit;
}

$id = $message['id'];
$rpcMethod = is_string($message['method'] ?? null) ? $message['method'] : '';
$params = is_array($message['params'] ?? null) ? $message['params'] : [];
$meta = is_array($params['_meta'] ?? null) ? $params['_meta'] : [];

// Protocol version: per-request _meta (2026-07-28), else the HTTP header, else the oldest supported.
$requested = $meta['io.modelcontextprotocol/protocolVersion'] ?? ($_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? null);
if ($rpcMethod === 'initialize') {
    $asked = is_string($params['protocolVersion'] ?? null) ? $params['protocolVersion'] : '';
    $version = in_array($asked, PROTOCOL_VERSIONS, true) ? $asked : '2025-11-25';
} elseif ($requested === null) {
    $version = '2025-03-26';
} elseif (in_array($requested, PROTOCOL_VERSIONS, true)) {
    $version = $requested;
} else {
    reply(400, rpc_error($id, -32022, 'Unsupported protocol version', ['supported' => PROTOCOL_VERSIONS, 'requested' => $requested]));
}
header('MCP-Protocol-Version: ' . $version);
$stateless = $version >= '2026-07-28';

$data = json_decode((string) @file_get_contents(__DIR__ . '/site-data.json'), true);
if (!is_array($data)) {
    reply(500, rpc_error($id, -32603, 'Site data is unavailable'));
}

$serverInfo = [
    'name' => SERVER_NAME,
    'title' => 'PriFab IT Solutions',
    'version' => SERVER_VERSION,
    'websiteUrl' => 'https://prifabit.com/',
];
$capabilities = ['tools' => ['listChanged' => false]];
$instructions = 'Read-only facts about PriFab IT Solutions (prifabit.com): company profile and contact details, services, products and case studies. To start a project or request a demo, send the person to https://prifabit.com/contact.';

switch ($rpcMethod) {
    case 'initialize':
        result($id, [
            'protocolVersion' => $version,
            'capabilities' => $capabilities,
            'serverInfo' => $serverInfo,
            'instructions' => $instructions,
        ], false);
    case 'server/discover':
        result($id, [
            'supportedVersions' => PROTOCOL_VERSIONS,
            'capabilities' => $capabilities,
            'serverInfo' => $serverInfo,
            'instructions' => $instructions,
        ], $stateless);
    case 'ping':
        result($id, [], $stateless);
    case 'tools/list':
        $list = ['tools' => tools()];
        if ($stateless) {
            $list['ttlMs'] = 3600000;
            $list['cacheScope'] = 'public';
        }
        result($id, $list, $stateless);
    case 'tools/call':
        $name = is_string($params['name'] ?? null) ? $params['name'] : '';
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        $output = call_tool($name, $args, $data);
        if ($output === null) {
            reply(200, rpc_error($id, -32602, 'Unknown tool: ' . $name));
        }
        result($id, [
            'content' => [['type' => 'text', 'text' => json_encode($output, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT)]],
            'structuredContent' => $output,
            'isError' => false,
        ], $stateless);
    default:
        reply(200, rpc_error($id, -32601, 'Method not found: ' . $rpcMethod));
}

// ------------------------------------------------------------------ tools

function tools(): array
{
    $readOnly = ['readOnlyHint' => true, 'destructiveHint' => false, 'idempotentHint' => true, 'openWorldHint' => false];
    $noInput = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
    return [
        [
            'name' => 'get_company_profile',
            'title' => 'Company profile and contact details',
            'description' => 'What PriFab IT Solutions does, how to contact it (email, phone, enquiry form), office addresses, public profiles and the about, contact and legal pages.',
            'inputSchema' => $noInput,
            'annotations' => $readOnly,
        ],
        [
            'name' => 'list_case_studies',
            'title' => 'Case studies',
            'description' => 'Published PriFab case studies with industry, solution type, attribution and summary. Optionally filter by a keyword (for example "retail" or "Tableau").',
            'inputSchema' => [
                'type' => 'object',
                'properties' => ['query' => ['type' => 'string', 'maxLength' => 100, 'description' => 'Keyword matched against title, industry, solution type and summary.']],
                'additionalProperties' => false,
            ],
            'annotations' => $readOnly,
        ],
        [
            'name' => 'list_products',
            'title' => 'Products',
            'description' => "PriFab's own business software (such as VanSales and the Merchandising Solution) with audience and features.",
            'inputSchema' => $noInput,
            'annotations' => $readOnly,
        ],
        [
            'name' => 'list_services',
            'title' => 'Services',
            'description' => 'The four service pillars (AI engineering, staff augmentation, software engineering, data services) and the specialist services under them, with page links.',
            'inputSchema' => $noInput,
            'annotations' => $readOnly,
        ],
    ];
}

function call_tool(string $name, array $args, array $data): ?array
{
    switch ($name) {
        case 'get_company_profile':
            return $data['company'];
        case 'list_services':
            return ['services' => $data['services']];
        case 'list_products':
            return ['products' => $data['products'], 'demoRequests' => 'https://prifabit.com/contact'];
        case 'list_case_studies':
            $query = is_string($args['query'] ?? null) ? trim(mb_substr($args['query'], 0, 100)) : '';
            $items = $data['caseStudies'];
            if ($query !== '') {
                $items = array_values(array_filter($items, function ($c) use ($query) {
                    $haystack = implode(' ', [$c['title'], $c['industry'], $c['solutionType'], $c['summary']]);
                    return mb_stripos($haystack, $query) !== false;
                }));
            }
            return ['caseStudies' => $items, 'count' => count($items)];
    }
    return null;
}

// ------------------------------------------------------------------ JSON-RPC helpers

function result($id, array $result, bool $stateless): void
{
    global $serverInfo;
    if ($stateless) {
        $result['resultType'] = 'complete';
        $result['_meta'] = ['io.modelcontextprotocol/serverInfo' => $serverInfo];
    }
    reply(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result === [] ? new stdClass() : $result]);
}

function rpc_error($id, int $code, string $text, ?array $extra = null): array
{
    $error = ['code' => $code, 'message' => $text];
    if ($extra !== null) {
        $error['data'] = $extra;
    }
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => $error];
}

function reply(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
